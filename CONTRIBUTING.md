# Contributing

How changes reach the CARL Lab website. Content edits (papers, people,
photos, news) only touch markdown and images; [docs/CONTENT.md](docs/CONTENT.md)
covers each one step by step. Code changes follow the same flow with a few
more checks.

## The flow

1. Branch from an up-to-date `main`:

   ```bash
   git switch main && git pull
   git switch -c add-tail-safe-paper
   ```

   Name the branch after the change: `add-tail-safe-paper`,
   `update-riad-profile`, `fix-gallery-viewer-focus`.

2. Make the change and check it locally (below).
3. Push the branch and open a pull request into `main`. Fill in the
   checklist in the template.
4. The **Verify** check runs on the pull request. A pull request can be
   merged once it passes (and, if branch protection asks for one, after a
   review).
5. Merging deploys: the **Deploy** workflow builds `main`, checks it again,
   and puts it live on carl.cs.unh.edu within a few minutes. See
   [docs/DEPLOY.md](docs/DEPLOY.md).

Nobody pushes to `main` directly, and nobody deploys by hand.

## Setting up

Node.js 22 (the version in `.nvmrc`; with nvm, run `nvm use`).

```bash
npm ci
npm run dev        # http://localhost:3001
```

## Checking a change

| Command | What it does | When |
|---|---|---|
| `npm run check` | Typecheck, lint, and production build. The build checks every content file and names the file and field on an error | Before every push |
| `npm run preview` | Serves the production build at http://127.0.0.1:3002 | To look at exactly what will go live |
| `npm run check:links` | Crawls the preview and fails on broken internal links, images, and `#section` links | After moving or renaming pages, papers or people |
| `npm run audit:layout` | Every page at phone, tablet and desktop widths: sideways scrolling, failed requests, script errors, content hidden without JavaScript | Any layout or style change |

The last two need a server running in another terminal: `npm run dev`
(the audit's default) or `npm run preview`, pointing the audit at it with
`AUDIT_BASE_URL=http://127.0.0.1:3002`. The audit needs the Playwright browser
once: `npx playwright install chromium`.

CI runs all of these against the production build on every pull request.

## Content changes and code changes

**Content** (`content/`, `public/images/`): follow
[docs/CONTENT.md](docs/CONTENT.md). Check facts against the source before
opening the pull request: paper titles, author lists, venues, years and DOIs
against the paper itself; names, roles and degrees with the person. Run
`npm run build` and look at the page in `npm run dev`. A reviewer checks the
facts and how the page looks; there is no code to review.

**Code** (`src/`, `scripts/`, config): run `npm run check`, and for anything
visible, `npm run audit:layout`. Add screenshots at 390px and 1440px wide
to the pull request. Design rules are in [docs/DESIGN.md](docs/DESIGN.md);
follow them rather than adding new colors, sizes or effects.

Keep the two apart where you can: a pull request that adds a paper should
not also restyle the page.

## Commit messages

Short, plain, imperative, describing the change:

```
Add TAIL-Safe paper (RSS 2026)
Update Riad Ahmed's profile photo
Fix gallery viewer losing focus on close
Group dependency updates weekly
```

One change per commit where practical. Explain why in the body when it is
not obvious from the summary line. Dependency pull requests from Dependabot
use `deps:` and `ci:` prefixes; merge them once Verify passes.

## Reviewers and CODEOWNERS

There is no `CODEOWNERS` file yet. To have GitHub request reviews
automatically, add `.github/CODEOWNERS` with real GitHub usernames or teams
of the `AssistiveRoboticsUNH` organization, for example:

```
# Everything: the site maintainers
*                 @AssistiveRoboticsUNH/website-maintainers
# Deploy setup: whoever manages the server
/.github/         @AssistiveRoboticsUNH/website-maintainers
/deploy/          @AssistiveRoboticsUNH/website-maintainers
```

The team must exist and have write access to the repository. Then turn on
"Require review from Code Owners" in the branch rule for `main`.

## Secrets

Never commit `.env` files, keys or passwords. Deploys need none in the
repository: the web server pulls verified builds from GitHub with its own
read-only token ([docs/DEPLOY.md](docs/DEPLOY.md)), and the site itself
needs no secrets.

Never add a self-hosted runner to this repository; the deploy design
depends on no workflow code ever running on the web server.
