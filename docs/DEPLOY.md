# Deploying the site

The site runs as a small Node.js server on the UNH Computer Science web
server, behind the department's web server (Apache or nginx), which handles
HTTPS. GitHub Actions builds every commit to `main`, checks it, copies it to
the server over SSH and switches the live site to it. Nobody deploys by hand.

- [How a deploy works](#how-a-deploy-works)
- [What to ask UNH IT](#what-to-ask-unh-it)
- [Server prerequisites](#server-prerequisites)
- [First-time server setup](#first-time-server-setup)
- [GitHub setup: secrets and variables](#github-setup-secrets-and-variables)
- [Branch protection](#branch-protection)
- [Rolling back](#rolling-back)
- [Redeploying an older commit](#redeploying-an-older-commit)
- [Troubleshooting](#troubleshooting)

---

## How a deploy works

1. **Checks** (`.github/workflows/ci.yml`, job **Verify**). On every pull
   request and every push to `main`: `npm ci`, typecheck, lint, then
   `npm run build`. The build loads every file in `content/` and stops on a
   missing or invalid field, so it is also the content check. The production
   server is then started on port 3002 and checked twice: an internal link
   check (`npm run check:links`: every same-site link, image and asset
   answers 200, every `#fragment` target exists, unknown paths get the 404
   page) and the layout audit (`npm run audit:layout`, in Playwright's
   Chromium). The built server is uploaded as the `site-build` artifact.
2. **Deploy** (`.github/workflows/deploy.yml`). On a push to `main`, or run
   by hand. It runs the same Verify job through `workflow_call`, then the
   **Deploy to production** job, in the GitHub `production` environment:
   1. Downloads the `site-build` artifact built and checked moments before.
   2. Copies it with `rsync` to a new folder, `DEPLOY_PATH/releases/<commit>/`.
      Files unchanged since the live release are hard-linked to it, not sent
      again. The live site is untouched while this runs.
   3. Over SSH (`deploy/remote.sh`): copies `shared/.env` into the release if
      there is one, links the image cache to `shared/cache`, then points
      `DEPLOY_PATH/current` at the new release in one atomic rename and runs
      the restart command.
   4. Health check on the server: `http://127.0.0.1:APP_PORT/` must answer
      200 with the new release's build ID in the page within 60 seconds. An
      old process still holding the port does not pass. If the check fails,
      `current` is switched back to the previous release, the service is
      restarted, and the job fails.
   5. Checks the public site: `/`, `/research` and `/sitemap.xml` at
      `SITE_URL` must answer 200. If not, it rolls back the same way and fails.
   6. Keeps the 5 most recently activated releases and deletes the rest.

   If the deploy secrets are not set, the job ends green with a "Deploy
   skipped" notice, so the repository works before the server is ready.

Deploys never overlap: they share the `deploy-production` concurrency
group, and a running deploy is never cancelled. If several commits land
while a deploy runs, GitHub keeps only the newest waiting run, which
contains all of them.

### What is on the server

```
DEPLOY_PATH/
  current -> releases/<commit>   what the service runs
  releases/<commit>/             one complete server per deployed commit:
    server.js                    the Next.js standalone server
    .next/                       compiled pages; .next/cache links to shared/cache
    node_modules/                only the packages the server needs (with sharp)
    public/                      images and other static files
    RELEASE                      the commit it was built from
  shared/
    .env                         optional environment settings (never in git)
    cache/                       Next.js image cache, kept across releases
  releases.log                   "<UTC time> <commit>" for every activation
```

### Build platform

The release contains compiled native code: `sharp`, which resizes images,
ships a prebuilt binary per platform, and the build runs on GitHub's
`ubuntu-24.04` runners (Linux x64, glibc). The server must therefore be
**Linux x64 with glibc** (Ubuntu, Debian, RHEL, Rocky, Fedora and the like;
not Alpine) running the **same Node.js major version as `.nvmrc`** (22).
If the server is ARM (aarch64), change `runs-on` in `ci.yml` to
`ubuntu-24.04-arm`. For the minimum glibc version, see sharp's
[install page](https://sharp.pixelplumbing.com/install).

---

## What to ask UNH IT

Send these questions before the first deploy:

1. **SSH access.** Can the lab have an account (for example `carl`) that
   accepts SSH key login from GitHub Actions? GitHub's runners use changing
   IP addresses
   ([published list](https://api.github.com/meta), the `actions` key); if
   SSH is only open on the campus network or VPN, we need either an
   exception for those ranges or a self-hosted runner on campus.
   What host name and port should we use?
2. **Node.js.** Is Node.js 22 installed, or may we install it (system
   package, NodeSource, or nvm in the lab account)? What OS and CPU
   architecture is the server (`uname -m`, `cat /etc/os-release`)?
3. **Running the service.** May we install a systemd service
   (`deploy/carl-website.service`) and a sudoers rule that lets the lab
   account run only `systemctl restart carl-website`
   (`deploy/sudoers-carl-website`)? If not, may we run it with pm2 or a
   user-level systemd service (needs `loginctl enable-linger`)?
4. **Port.** Which local port may the server listen on (we default to
   3002, on 127.0.0.1 only)?
5. **Reverse proxy and HTTPS.** Does carl.cs.unh.edu go through Apache or
   nginx, and can it proxy to `http://127.0.0.1:3002` (examples in
   `deploy/apache-carl-website.conf` and `deploy/nginx-carl-website.conf`)?
   Who manages the TLS certificate? Does the current WordPress site need to
   be archived first?
6. **Folder.** Where should the site live (for example `/srv/carl-website`)?
   It needs about 300 MB at most for 5 releases (about 55 MB each, less when files are shared between releases), plus the image cache. Is `rsync` installed?
7. **Backups and monitoring.** Is the folder backed up, and do they monitor
   the service? Neither is required: every release can be rebuilt from git.

---

## Server prerequisites

- Linux x64 with glibc (see [Build platform](#build-platform)).
- Node.js 22 (`node -v`), at the path the service uses (`/usr/bin/node` in
  the example unit; adjust if it is elsewhere, e.g. under nvm).
- `rsync`, `bash`, and `curl` or `wget`.
- An SSH account that owns `DEPLOY_PATH`.
- A reverse proxy (Apache or nginx) that terminates HTTPS and forwards to the
  Node port.

---

## First-time server setup

The examples use `/srv/carl-website` as `DEPLOY_PATH`, `carl` as the
account and `3002` as the port. Substitute the real values in every file.

1. **Make a deploy key** on your own machine (not on the server). It is used
   only by GitHub Actions:

   ```bash
   ssh-keygen -t ed25519 -N "" -C "carl-website deploy" -f carl_website_deploy_key
   ```

   This writes `carl_website_deploy_key` (private: goes into the
   `DEPLOY_SSH_KEY` secret) and `carl_website_deploy_key.pub` (public: goes
   on the server). Delete both local files after setup. Both names are
   ignored by git.

2. **Authorize the key** on the server for the deploy account. Restricting
   it to no port forwarding and no agent forwarding is optional but cheap:

   ```bash
   # on the server, as the deploy account
   mkdir -p ~/.ssh && chmod 700 ~/.ssh
   echo 'no-port-forwarding,no-agent-forwarding,no-X11-forwarding ssh-ed25519 AAAA... carl-website deploy' >> ~/.ssh/authorized_keys
   chmod 600 ~/.ssh/authorized_keys
   ```

3. **Record the server's host key** for `DEPLOY_KNOWN_HOSTS`. From a trusted
   network:

   ```bash
   ssh-keyscan -p 22 -t ed25519,rsa,ecdsa carl.cs.unh.edu
   ```

   Compare the fingerprint with what UNH IT reports (or with
   `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` run on the server).
   Copy all the printed lines into the secret. With a non-default port the
   lines start with `[host]:port`, which is what SSH expects.

4. **Create the folders:**

   ```bash
   sudo mkdir -p /srv/carl-website/releases /srv/carl-website/shared/cache
   sudo chown -R carl:carl /srv/carl-website
   ```

5. **Optional environment file**, `/srv/carl-website/shared/.env`
   (`chmod 600`). The site needs no secrets today; this is where any future
   one goes. The service reads it, and each release gets a copy.

6. **Install the service** (systemd, the default):

   ```bash
   sudo cp deploy/carl-website.service /etc/systemd/system/
   sudo visudo -f /etc/sudoers.d/carl-website   # paste deploy/sudoers-carl-website
   sudo systemctl daemon-reload
   sudo systemctl enable carl-website
   ```

   Do not start it yet: `current` does not exist until the first deploy,
   and the first deploy's restart starts it.

   Without sudo, use pm2 (`deploy/ecosystem.config.cjs`) or a user unit:
   put the same unit in `~/.config/systemd/user/`, drop `User`, `Group` and
   `ProtectHome`, change `WantedBy` to `default.target`, ask IT for
   `loginctl enable-linger carl`, and set `DEPLOY_RESTART_CMD` to
   `systemctl --user restart carl-website`.

7. **Reverse proxy.** Give IT `deploy/apache-carl-website.conf` or
   `deploy/nginx-carl-website.conf`. Next.js already sends long-lived cache
   headers for `/_next/static/` and compresses responses itself.

8. **Add the GitHub secrets** (next section) and run **Deploy** from the
   Actions tab (Run workflow, `main`). Watch the job; afterwards,
   `systemctl status carl-website` on the server should show it running
   from `/srv/carl-website/current/server.js`.

---

## GitHub setup: secrets and variables

Create the environment: repository **Settings → Environments → New
environment → `production`**. Optionally add "Required reviewers" (every
deploy then waits for approval) and limit "Deployment branches" to `main`.
Add these as **environment secrets** of `production`:

| Secret | Required | Value |
|---|---|---|
| `DEPLOY_HOST` | yes | Server host name, e.g. `carl.cs.unh.edu` or the internal SSH host IT gives you |
| `DEPLOY_USER` | yes | The SSH account, e.g. `carl` |
| `DEPLOY_PATH` | yes | Absolute path of the site folder, e.g. `/srv/carl-website` (no trailing slash) |
| `DEPLOY_SSH_KEY` | yes | The whole private key file `carl_website_deploy_key`, including the `BEGIN` and `END` lines |
| `DEPLOY_KNOWN_HOSTS` | yes | The `ssh-keyscan` lines from step 3 |
| `DEPLOY_PORT` | no | SSH port, default `22` |
| `DEPLOY_RESTART_CMD` | no | Command that restarts the site, default `sudo systemctl restart carl-website`. Can also be a variable |

And these as **environment variables** of `production` (not secret):

| Variable | Default | Meaning |
|---|---|---|
| `SITE_URL` | `https://carl.cs.unh.edu` | Public address used by the live check after a deploy |
| `APP_PORT` | `3002` | Port the Node server listens on, for the on-server health check. Must match `PORT` in the service |

With any required secret missing, Deploy and Roll back finish with a
"skipped" notice instead of failing.

The site's own public address for canonical links, the sitemap and link
previews is `SITE.url` in `src/data/site.ts`, not a deploy setting; change
it there if the domain changes.

---

## Branch protection

Repository **Settings → Branches → Add branch ruleset** (or classic
"branch protection rule") for `main`:

- Require a pull request before merging (1 approval is enough for a small
  lab; 0 also works if people work alone, the checks still gate the merge).
- Require status checks to pass, and require branches to be up to date.
  Required check: **`Verify`** (the job in `ci.yml`; it appears in the list
  after the workflow has run once on a pull request).
- Block force pushes and deletions.

The Deploy workflow's jobs (`Verify / Verify`, `Deploy to production`) run
after merging and should not be required checks.

---

## Rolling back

**Fastest: switch to a release still on the server.** Actions → **Roll
back** → Run workflow:

- Leave `release` empty to go back to the release that was live before the
  current one.
- Enter a full commit SHA to switch to that release (it must be one of the
  last 5 activated; the job prints the list).
- Enter `list` to only print the releases on the server.

It switches `current`, restarts, and runs the same health and live checks.
Nothing is rebuilt. The next push to `main` deploys as usual, so also revert
the bad commit on `main` (a pull request with `git revert <sha>`), or the
next unrelated change will bring it back.

**By hand on the server**, if GitHub is unavailable:

```bash
cd /srv/carl-website
tail -n 5 releases.log                                   # recent releases
ln -sfn releases/<commit> current.next && mv -Tf current.next current
sudo systemctl restart carl-website
```

---

## Redeploying an older commit

Actions → **Deploy** → Run workflow on `main`, with `ref` set to the commit
SHA (or a tag). It builds and checks that commit, then deploys it like any
other release. Use this when the release you want is no longer on the
server.

---

## Troubleshooting

| Symptom | Likely cause |
|---|---|
| "Deploy skipped" notice | A required secret is missing from the `production` environment, or it was added as a repository secret under a different name |
| `Host key verification failed` | `DEPLOY_KNOWN_HOSTS` is missing the server's key, or the host or port differs from `DEPLOY_HOST` / `DEPLOY_PORT` |
| `Permission denied (publickey)` | Public key not in the account's `authorized_keys`, or `DEPLOY_SSH_KEY` is not the matching private key |
| SSH times out | The server only accepts SSH from the campus network; see question 1 for IT |
| `sudo: a password is required` | The sudoers rule is missing or names a different `systemctl` path |
| Health check fails, previous release restored | Check `journalctl -u carl-website -n 50` on the server. Common: wrong Node major version; `PORT` in the unit differs from `APP_PORT`; sharp fails to load (server is not Linux x64 glibc) |
| On-server check passes, live check fails | The reverse proxy is not forwarding to `APP_PORT`, or `SITE_URL` is wrong |
| Images fail but pages load | The service cannot write `shared/cache`; check owner and the unit's `ReadWritePaths` |
