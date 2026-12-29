# Deploying the site

The site runs as a small Node.js server on the lab's web server,
carl.cs.unh.edu (Fedora Linux, UNH Computer Science), behind Apache, which
handles HTTPS. Every commit to `main` is built and checked on GitHub's
runners. A **deploy agent on the server** asks GitHub every 2 minutes
whether there is a new verified build, downloads it, checks where it came
from and puts it live. Nobody deploys by hand.

The server makes only outbound HTTPS calls. SSH is closed outside the
campus network, and nothing on GitHub can reach in or run commands on the
server.

- [How a deploy works](#how-a-deploy-works)
- [Security model](#security-model)
- [First-time server setup](#first-time-server-setup)
- [GitHub settings](#github-settings)
- [First deploy and the switch from WordPress](#first-deploy-and-the-switch-from-wordpress)
- [Going back to WordPress](#going-back-to-wordpress)
- [TLS certificate](#tls-certificate)
- [Branch protection](#branch-protection)
- [Updating the server scripts](#updating-the-server-scripts)
- [Rolling back](#rolling-back)
- [Redeploying an older commit](#redeploying-an-older-commit)
- [Uptime monitoring](#uptime-monitoring)
- [Troubleshooting](#troubleshooting)

---

## How a deploy works

1. **Checks** (`.github/workflows/ci.yml`, job **Verify**, GitHub's
   `ubuntu-24.04` runners). On every pull request and every push to `main`:
   `npm ci`, typecheck, lint, then `npm run build`. The build loads every
   file in `content/` and stops on a missing or invalid field, so it is also
   the content check. The production server is then started on port 3002
   and checked with the internal link check (`npm run check:links`) and the
   layout audit (`npm run audit:layout`). The assembled server
   (`.next/standalone` with `.next/static`, `public/` and a `RELEASE` file
   naming the commit) is uploaded as the `site-build` artifact.
2. **Deploy** (`.github/workflows/deploy.yml`, GitHub-hosted). On a push to
   `main`, or run by hand from `main`. The first job resolves the commit to
   a full SHA and checks that it is on `main`; then Verify builds that
   commit with no caches restored or saved. A green run means "this build
   may go live".
3. **Deploy agent** (`deploy/deploy-agent.sh`, on the server, run every 2
   minutes by `carl-deploy.timer` as the account `carl`). It finds the
   newest successful Deploy run on `main`. If that run is newer than the
   last one it handled (higher run id, or a re-run with a higher attempt),
   it downloads the `site-build` artifact and checks it (see
   [Security model](#security-model)), then `deploy/release.sh deploy`:
   1. copies it into `/srv/carl-website/releases/<commit>/` with
      `rsync --link-dest`, so files unchanged since the live release are
      hard links to it; the live site is untouched meanwhile;
   2. links the image cache to `shared/cache`, points
      `/srv/carl-website/current` at the new release in one atomic rename
      and runs `sudo systemctl restart carl-website`;
   3. health check: `http://127.0.0.1:3002/` must answer 200 with the new
      release's build ID in the page within 60 seconds (an old process
      still holding the port does not pass);
   4. public check: `/`, `/research` and `/sitemap.xml` at `SITE_URL` must
      answer 200;
   5. if either check fails, switches `current` back to the previous
      release and restarts; otherwise keeps the 5 most recently activated
      releases and deletes the rest.
   6. warms the image cache: requests, on loopback, every resized image
      (each `srcset` width, as AVIF) that the sitemap's pages link to, two
      at a time, for at most 10 minutes. Without it the first visitor to
      ask for a size waits while the server makes it (1 to 4 seconds for a
      large AVIF, against about 0.2 s from the cache). Sizes already cached
      answer at once, so this takes seconds on most deploys; a deploy that
      changes many images, or the image sizes in `next.config.ts`, takes a
      few minutes. It never fails the deploy. The counts it prints
      (`200 HIT`, `200 MISS`) are in `journalctl -u carl-deploy`.

   Each run is handled once, and the agent only ever moves forward to a
   newer run; it never rolls back on its own. A failed deploy is retried by
   pushing a fix, running Deploy again, or re-running the Deploy run.
4. **Deploy check** (`.github/workflows/deploy-check.yml`, GitHub-hosted).
   After each successful Deploy run it waits up to 15 minutes for the
   public site to serve that build, and fails (GitHub emails whoever
   started the run) if it does not.

If the server is down, nothing is lost: when the agent runs again it
deploys the newest successful build.

### What is on the server

```
/srv/carl-website/                 owner carl (deploy account)
  current -> releases/<commit>     what the service runs
  releases/<commit>/               one complete server per deployed commit
  shared/cache/                    Next.js image cache; owner carl-web
  releases.log                     "<UTC time> <commit>" for every activation
  agent.state                      id of the last workflow run handled
/usr/local/libexec/carl-website/   release.sh, deploy-agent.sh (root-owned)
/etc/carl-website/                 deploy.conf, github-token (root-owned)
/etc/systemd/system/               carl-website.service, carl-deploy.service, carl-deploy.timer
/etc/sudoers.d/carl-website        lets carl run `systemctl restart carl-website`
```

Two accounts: **`carl`** deploys (owns the releases, runs the agent, may
restart the service and nothing else as root) and **`carl-web`** runs the
site (reads the releases, writes only `shared/cache`, heavily sandboxed by
the unit).

### Build platform

The release contains native code (`sharp`) built on `ubuntu-24.04` (Linux
x64, glibc). The server is Fedora x64 with Node.js 22 at `/usr/bin/node`,
matching `.nvmrc`. If either changes, change `runs-on` in `ci.yml` or
`.nvmrc` to match.

---

## Security model

**The server never runs code from GitHub Actions.** An earlier design used
a self-hosted runner on the server with a job-started hook as an
allow-list. That was dropped: the hook runs as part of the job, and
GitHub's documentation does not promise that its failure stops steps marked
`if: always()`, so a workflow pushed to any branch could have reached the
server. Now the server pulls, and only data comes down: a build artifact
and a few API answers. The scripts that act on them are installed by root
from this repository and are not writable by the deploy account.

Before the agent uses a build it checks:

- the run is of `.github/workflows/deploy.yml`, event `push` or
  `workflow_dispatch`, branch `main`, conclusion `success`;
- the run's commit is on `main` (compare API), so the workflow that
  produced the artifact is the reviewed one on `main`, not one from a
  branch or a tag named `main`;
- the artifact's SHA-256 matches the digest GitHub recorded at upload;
- the tarball holds only files, folders and links that stay inside the
  release;
- the build's own commit (its `RELEASE` file) is a full SHA on `main`.

The tarball is listed into files before anything is extracted (so a
failing `tar` stops the agent), entries other than files, folders and
links are refused, as are `..` and absolute paths, and after extraction
(without the archive's owners or permissions) every link must be relative
and resolve inside the release.

**Going back is deliberate.** Nothing on GitHub can make the server switch
to an older release. A rollback is a command run on the server
([Rolling back](#rolling-back)); an older commit can also be redeployed
on purpose through a new Deploy run with `ref`, which is a newer run and
goes through all the checks above.

Other points:

- **Settings are values, not commands.** The paths and the restart command
  are fixed in `release.sh`; `/etc/carl-website/deploy.conf` (root-owned)
  holds a port, an address, a flag and a count, each checked against a
  pattern. Workflow inputs (`ref`, `release`) go through environment
  variables and are validated; none is interpolated into a script.
- **The token is read-only.** A fine-grained token for this repository
  only, with Actions: read, Contents: read and Metadata: read. It is stored
  in `/etc/carl-website/github-token`, owned by root, readable by `carl`.
  Whoever holds it can read the repository, nothing more.
- **Artifact attestations** (`actions/attest-build-provenance`) would add
  a signature on the build, but GitHub offers them for private
  repositories only on GitHub Enterprise Cloud; the organization is on the
  free plan. If the repository is made public, add an attestation step to
  Deploy and `gh attestation verify --repo AssistiveRoboticsUNH/Website
  --signer-workflow AssistiveRoboticsUNH/Website/.github/workflows/deploy.yml`
  to the agent.
- **Fork pull requests** only ever run `ci.yml` on GitHub's runners and
  cannot produce a Deploy run on `main`. If the repository is ever made
  public, set Settings → Actions → General → Fork pull request workflows
  to **Require approval for all external contributors**. Never add a
  self-hosted runner for this repository.
- **Merging is deploying.** Anyone who can merge to `main` can put code on
  the server. Keep branch protection on (below).

---

## First-time server setup

As root (`sudo -i`). Already done: the account `carl` with a home
directory, and `/srv/carl-website/{releases,shared/cache}` owned by `carl`.

1. **Get the files.** The repository is private: clone it with your GitHub
   user name and a token as the password, or copy the `deploy/` folder from
   a campus machine with `scp`.

   ```bash
   git clone https://github.com/AssistiveRoboticsUNH/Website.git /root/carl-website-src
   cd /root/carl-website-src
   ```

2. **Packages and the site account:**

   ```bash
   dnf install -y jq unzip rsync curl
   useradd --system --no-create-home --home-dir / --shell /sbin/nologin carl-web
   chown carl:carl /srv/carl-website /srv/carl-website/releases /srv/carl-website/shared
   chmod 755 /srv/carl-website /srv/carl-website/releases /srv/carl-website/shared
   chown carl-web:carl-web /srv/carl-website/shared/cache
   chmod 750 /srv/carl-website/shared/cache
   ```

3. **Back up the web server configuration** (to go back to WordPress):

   ```bash
   mkdir -p /root/httpd-backup
   cp -a /etc/httpd/conf /etc/httpd/conf.d /root/httpd-backup/
   ```

4. **Scripts, settings, units, sudoers rule:**

   ```bash
   install -d -o root -g root -m 755 /usr/local/libexec/carl-website /etc/carl-website
   install -o root -g root -m 755 deploy/release.sh deploy/deploy-agent.sh /usr/local/libexec/carl-website/
   install -o root -g root -m 644 deploy/deploy.conf.example /etc/carl-website/deploy.conf
   sed -i 's/^SKIP_PUBLIC_CHECK=.*/SKIP_PUBLIC_CHECK=true/' /etc/carl-website/deploy.conf   # until Apache is switched
   install -o root -g root -m 644 deploy/carl-website.service deploy/carl-deploy.service \
     deploy/carl-deploy.timer /etc/systemd/system/
   install -o root -g root -m 440 deploy/sudoers-carl-website /etc/sudoers.d/carl-website
   visudo -cf /etc/sudoers.d/carl-website                    # must print "parsed OK"
   systemctl daemon-reload
   systemd-analyze verify /etc/systemd/system/carl-website.service /etc/systemd/system/carl-deploy.service
   systemctl enable carl-website
   ```

   Do not start `carl-website` yet: `current` does not exist until the
   first deploy, whose restart starts it.

5. **The token.** On GitHub: your avatar → Settings → Developer settings →
   Personal access tokens → Fine-grained tokens → Generate new token.
   Resource owner **AssistiveRoboticsUNH**, repository access **Only select
   repositories → Website**, permissions **Actions: Read-only** and
   **Contents: Read-only** (Metadata: Read-only is added by itself), the
   longest expiry the organization allows. An organization owner may have
   to approve it. Then on the server:

   ```bash
   install -o root -g carl -m 640 /dev/null /etc/carl-website/github-token
   read -rs -p 'Token: ' t && printf '%s\n' "$t" > /etc/carl-website/github-token && unset t
   ```

   Put a reminder in the calendar for the expiry date; when it lapses the
   agent logs `401` and Deploy check fails. Replace the file's content with
   a new token, nothing else changes.

6. **Start the agent:**

   ```bash
   systemctl enable --now carl-deploy.timer
   systemctl start carl-deploy.service       # run once now
   journalctl -u carl-deploy -n 50 --no-pager
   ```

   It deploys the newest successful Deploy run on `main` at once, even
   before the pull request that adds this setup is merged (that build is
   the same site). Expect "Release <commit> is live." and
   "Public check skipped".

7. **Check the service and its sandbox:**

   ```bash
   systemctl status carl-website
   curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3002/       # 200
   systemd-analyze security carl-website
   ```

   The hardening lines in `carl-website.service` were chosen for Node, but
   could not be tested on this Fedora version before. If the service does
   not start, `journalctl -u carl-website -n 50` names the cause; most
   likely `SystemCallFilter` (look for `SIGSYS`) or `PrivateUsers`. Comment
   out that line, then `systemctl daemon-reload && systemctl restart
   carl-website`, and tell the maintainers so the file can be fixed.

---

## GitHub settings

1. **Repository variables** (Settings → Secrets and variables → Actions →
   Variables). Used only by the GitHub-side checks; the server's settings
   are in `/etc/carl-website/deploy.conf`.

   | Variable | Default | Meaning |
   |---|---|---|
   | `SITE_URL` | `https://carl.cs.unh.edu` | Public address for Deploy check and Uptime |
   | `SKIP_PUBLIC_CHECK` | unset | `true` pauses Deploy check and Uptime (before Apache is switched) |

2. **Old secrets.** Delete `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_PATH`,
   `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`, `DEPLOY_PORT` and
   `DEPLOY_RESTART_CMD` if they were ever added (repository or
   `production` environment); nothing uses them. The `production`
   environment is no longer used either.
3. **No self-hosted runners.** Settings → Actions → Runners should stay
   empty.

The site's own address for canonical links, the sitemap and link previews
is `SITE.url` in `src/data/site.ts`, not a deploy setting.

---

## First deploy and the switch from WordPress

WordPress keeps serving carl.cs.unh.edu until Apache is switched, so the
first deploy only checks the site on the server itself. The WordPress files
and database stay on disk, untouched.

1. Before merging this setup: `gh variable set SKIP_PUBLIC_CHECK --body
   true --repo AssistiveRoboticsUNH/Website`, and finish
   [First-time server setup](#first-time-server-setup). The agent's first
   run must end with "Release <commit> is live."

2. **Switch Apache** (as root). Find the WordPress HTTPS block:

   ```bash
   grep -n 'VirtualHost\|ServerName\|DocumentRoot\|SSLCertificate\|Include' /etc/httpd/conf/httpd-le-ssl.conf
   ```

   In `/etc/httpd/conf/httpd-le-ssl.conf`, replace the whole
   `<VirtualHost *:443>` block whose `ServerName` is `carl.cs.unh.edu`
   (from `<VirtualHost *:443>` to its `</VirtualHost>`) with the block in
   `deploy/apache-carl-website.conf`. Its `SSLCertificateFile` and
   `SSLCertificateKeyFile` point at `/etc/httpd/certs/carl.cs.unh.edu/`,
   where acme.sh installs the certificate (see
   [TLS certificate](#tls-certificate)). Keep any `ServerAlias` lines of
   the old block. Leave the other virtual hosts and the
   port-80 host in `/etc/httpd/conf/httpd.conf` (certbot's redirect to
   https) as they are.

   Then edit `<VirtualHost _default_:443>` in
   `/etc/httpd/conf.d/ssl.conf`. Before the switch this default host, not
   the block in `httpd-le-ssl.conf`, was what actually served WordPress
   (it uses the main DocumentRoot, `/var/www/carl.cs.unh.edu`). It has no
   `ServerName`, so Apache gives it the machine's host name,
   carl.cs.unh.edu, and because `conf.d/ssl.conf` is loaded before
   `httpd-le-ssl.conf` it wins every request for carl.cs.unh.edu. Add a
   `ServerName` as the first line inside the block, and the redirect after
   its SSL lines, so that requests for unknown host names (such as the
   bare IP address) go to the new site instead of WordPress:

   ```apache
   <VirtualHost _default_:443>
   ServerName default.invalid
   ...
   Redirect permanent / https://carl.cs.unh.edu/
   </VirtualHost>
   ```

   Without the `ServerName` line the redirect points carl.cs.unh.edu at
   itself and browsers show `ERR_TOO_MANY_REDIRECTS`.

   Check and load:

   ```bash
   apachectl configtest && systemctl reload httpd   # must print "Syntax OK"
   httpd -S 2>&1 | grep -iE 'carl|default'
   ```

   `httpd -S` must list `default server default.invalid` for `*:443` and
   `port 443 namevhost carl.cs.unh.edu` from `httpd-le-ssl.conf`.

3. **Check the public site**, then turn the public checks on:

   ```bash
   for p in / /research /publications /sitemap.xml; do
     curl -s -o /dev/null -w "%{http_code} $p\n" "https://carl.cs.unh.edu$p"
   done                                           # all 200
   sed -i 's/^SKIP_PUBLIC_CHECK=.*/SKIP_PUBLIC_CHECK=false/' /etc/carl-website/deploy.conf
   ```

   and on your machine:

   ```bash
   gh variable delete SKIP_PUBLIC_CHECK --repo AssistiveRoboticsUNH/Website
   gh workflow run uptime.yml --repo AssistiveRoboticsUNH/Website
   ```

4. **Check the certificate** as described in
   [TLS certificate](#tls-certificate). The `ServerName default.invalid`
   line added to `conf.d/ssl.conf` in step 2 stays; renewals do not touch
   it.

## Going back to WordPress

As root, restore the backed-up configuration and reload:

```bash
cp -a /root/httpd-backup/conf/httpd-le-ssl.conf /etc/httpd/conf/httpd-le-ssl.conf
cp -a /root/httpd-backup/conf.d/ssl.conf /etc/httpd/conf.d/ssl.conf
apachectl configtest && systemctl reload httpd
sed -i 's/^SKIP_PUBLIC_CHECK=.*/SKIP_PUBLIC_CHECK=true/' /etc/carl-website/deploy.conf
```

and `gh variable set SKIP_PUBLIC_CHECK --body true --repo
AssistiveRoboticsUNH/Website` on your machine. WordPress answers again at
once; its files and database were never touched. To stop the new site as
well: `systemctl disable --now carl-deploy.timer carl-website`.

---

## TLS certificate

The certificate for carl.cs.unh.edu comes from Let's Encrypt through
[acme.sh](https://github.com/acmesh-official/acme.sh), not certbot. The
campus firewall blocks inbound port 80, so the HTTP-01 challenge cannot
work; acme.sh uses the TLS-ALPN-01 challenge on port 443 instead. This has
been the setup since 2026-12-28. The current certificate (ECC, ec-256)
expires on 2027-03-29.

**Where things are** (all as root):

- acme.sh is installed in `/root/.acme.sh`; its source clone is in
  `/root/acme.sh-src`.
- The certificate and key are installed to
  `/etc/httpd/certs/carl.cs.unh.edu/fullchain.pem` and `privkey.pem`. Both
  `/etc/httpd/conf/httpd-le-ssl.conf` and `/etc/httpd/conf.d/ssl.conf`
  point `SSLCertificateFile` and `SSLCertificateKeyFile` there. After each
  renewal acme.sh copies the new files there and runs
  `systemctl reload httpd`.
- The old certbot lineage for carl.cs.unh.edu has been deleted, so nothing
  under `/etc/letsencrypt/live/` or `/etc/letsencrypt/renewal/` is used for
  this site.
- `httpd-le-ssl.conf` still has
  `Include /etc/letsencrypt/options-ssl-apache.conf`. Keep that file:
  deleting the certbot lineage does not remove it. If certbot is ever
  uninstalled, copy the file elsewhere or put its SSL options directly in
  the virtual host first, or Apache will not start.

**How it was issued:**

```bash
/root/.acme.sh/acme.sh --issue --alpn --force -d carl.cs.unh.edu \
  --keylength ec-256 --server letsencrypt \
  --pre-hook "systemctl stop httpd" --post-hook "systemctl start httpd"
/root/.acme.sh/acme.sh --install-cert --ecc -d carl.cs.unh.edu \
  --fullchain-file /etc/httpd/certs/carl.cs.unh.edu/fullchain.pem \
  --key-file /etc/httpd/certs/carl.cs.unh.edu/privkey.pem \
  --reloadcmd "systemctl reload httpd"
```

The TLS-ALPN-01 challenge needs port 443 to itself, so the hooks stop
Apache before the challenge and start it again afterwards. The site is down
for about 10 to 20 seconds on each renewal.

**Renewal.** The systemd units `/etc/systemd/system/acme-renew.service`
and `acme-renew.timer` run
`/root/.acme.sh/acme.sh --cron --home /root/.acme.sh` once a day
(`RandomizedDelaySec=1h`, `Persistent=true`). acme.sh renews when the
CA's renewal window (ARI) opens; the first renewal should happen around
2027-02-28. The hooks and install paths above are saved with the
certificate, so renewals need no arguments.

**Checking it:**

```bash
systemctl list-timers acme-renew.timer          # next run
journalctl -u acme-renew -n 20                  # last runs
/root/.acme.sh/acme.sh --list                   # certificate and renewal date
openssl x509 -enddate -noout -in /etc/httpd/certs/carl.cs.unh.edu/fullchain.pem
echo | openssl s_client -connect carl.cs.unh.edu:443 -servername carl.cs.unh.edu 2>/dev/null \
  | openssl x509 -noout -enddate                # what Apache serves
```

**Forcing a renewal** (Apache stops for a few seconds):

```bash
/root/.acme.sh/acme.sh --renew -d carl.cs.unh.edu --ecc --force
```

If UNH IT ever opens inbound port 80, nothing needs to change: acme.sh
keeps using port 443.

---

## Branch protection

Repository **Settings → Branches → Add branch ruleset** for `main`:

- Require a pull request before merging.
- Require status checks to pass, and require branches to be up to date.
  Required check: **`Verify`** (the job in `ci.yml`).
- Block force pushes and deletions.

The Deploy, Deploy check and Uptime workflows run after merging and should
not be required checks.

---

## Updating the server scripts

The server runs installed copies of `deploy/release.sh` and
`deploy/deploy-agent.sh` from `/usr/local/libexec/carl-website/`, not the
files in a release. After a merge that changes either script, copy them in
again, as root, from the checkout made in
[First-time server setup](#first-time-server-setup), step 1:

```bash
cd /root/carl-website-src && git pull
install -o root -g root -m 755 deploy/release.sh deploy/deploy-agent.sh /usr/local/libexec/carl-website/
```

The next deploy uses them.

---

## Rolling back

On the server (campus network or VPN), as root or with sudo. It switches
to a release still on the server (one of the last 5 activated), restarts,
and runs the same health and public checks; nothing is rebuilt:

```bash
sudo -u carl /usr/local/libexec/carl-website/release.sh list
sudo -u carl /usr/local/libexec/carl-website/release.sh rollback            # previous release
sudo -u carl /usr/local/libexec/carl-website/release.sh rollback <commit>
```

The agent does not undo a rollback: it only deploys a Deploy run newer than
the last one it handled. Also revert the bad commit on `main`
(`git revert <sha>` in a pull request); that merge is the next Deploy run.
Without server access, the same pull request is the way back: the revert
builds and deploys like any change.

---

## Redeploying an older commit

Actions → **Deploy** → Run workflow on `main`, with `ref` set to a commit
SHA (or tag) that is on `main`. It builds and checks that commit; the agent
then deploys it like any other build. Use this when the release you want is
no longer on the server.

---

## Uptime monitoring

`.github/workflows/uptime.yml` runs every 15 minutes on GitHub's runners
(outside the campus network) and by hand. It expects 200 from `/`,
`/research`, `/publications` and `/sitemap.xml` at `SITE_URL`, and a TLS
certificate valid for at least 14 more days. On failure it opens an issue
labelled `site-down` (or comments on the open one); once everything passes
again it closes that issue. It uses only the workflow's own token
(`issues: write`). GitHub turns scheduled workflows off after 60 days
without repository activity; re-enable it on the Actions tab if that
happens. It is paused while `SKIP_PUBLIC_CHECK` is `true`.

---

## Troubleshooting

All agent output is in `journalctl -u carl-deploy`; the site's in
`journalctl -u carl-website`.

| Symptom | Likely cause |
|---|---|
| Deploy green, Deploy check red | The agent did not deploy it: read `journalctl -u carl-deploy`. Common: token expired or not approved (`401`/`403`), artifact expired (older than 14 days), timer stopped (`systemctl list-timers carl-deploy.timer`) |
| `sudo: a password is required` | The sudoers rule is missing or `visudo -cf` failed |
| Health check fails, previous release restored | `journalctl -u carl-website -n 50`. Common: a hardening line (see setup step 7); `PORT` in the unit differs from `APP_PORT`; Node major version changed |
| Health passes, public check fails | Apache does not proxy to port 3002 yet (keep `SKIP_PUBLIC_CHECK=true` until the switch), or `SITE_URL` is wrong. `tail /var/log/httpd/carl-website-error.log` |
| Images fail but pages load | `shared/cache` is not owned by `carl-web` |
| A replaced photo still shows the old version | Resized copies are kept for up to a day (`minimumCacheTTL` in `next.config.ts`). Wait, or save the photo under a new name; to clear the cache at once: `rm -rf /srv/carl-website/shared/cache/images/*` as root, then rerun the warm-up with `sudo -u carl /usr/local/libexec/carl-website/release.sh activate "$(basename "$(readlink /srv/carl-website/current)")"` |
| `ERR_TOO_MANY_REDIRECTS` after the switch | The `<VirtualHost _default_:443>` block in `conf.d/ssl.conf` has the redirect but no `ServerName`, so it takes the name carl.cs.unh.edu and redirects to itself. Add `ServerName default.invalid` as its first line, `apachectl configtest && systemctl reload httpd`, and check `httpd -S` (see [the switch](#first-deploy-and-the-switch-from-wordpress)) |
| Certificate warning from Uptime | Renewal has not run or failed: `journalctl -u acme-renew -n 50`, `systemctl list-timers acme-renew.timer`, `/root/.acme.sh/acme.sh --list`. Force one with `/root/.acme.sh/acme.sh --renew -d carl.cs.unh.edu --ecc --force`, and check that Apache came back (`systemctl status httpd`). See [TLS certificate](#tls-certificate) |
