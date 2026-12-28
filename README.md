# CARL Lab website

[![CI](https://github.com/AssistiveRoboticsUNH/Website/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/AssistiveRoboticsUNH/Website/actions/workflows/ci.yml)

Website for the Cognitive Assistive Robotics Lab, Department of Computer
Science, University of New Hampshire.

**Lab members:** to add a paper, a team profile, a robot, a gallery photo, a news item, or to edit
a research area, you only edit markdown files. Read [`docs/CONTENT.md`](docs/CONTENT.md); no coding needed.

- [`CONTRIBUTING.md`](CONTRIBUTING.md): branches, pull requests, checks, commit messages
- [`docs/CONTENT.md`](docs/CONTENT.md): adding and editing content
- [`docs/DEPLOY.md`](docs/DEPLOY.md): how the site is built, deployed and rolled back
- [`docs/DESIGN.md`](docs/DESIGN.md): design system

## Stack

- Next.js 16 (App Router) with React 19; pages are generated at build time
  and served by the Next.js standalone server (`output: "standalone"`)
- Tailwind CSS v4, design tokens in `src/app/globals.css`
- gray-matter for the markdown content in `content/`
- Lenis for smooth scrolling, lucide-react for icons

## Running it locally

Requires Node.js 22 (`.nvmrc`).

```bash
npm ci
npm run dev            # http://localhost:3001
```

Other commands:

```bash
npm run check          # typecheck + lint + build; run before every push
npm run build          # production build; also checks every content file
npm run preview        # serves the production build at http://127.0.0.1:3002
npm run typecheck
npm run lint
npm run check:links    # internal link check; needs `npm run preview` running
npm run audit:layout   # needs `npm run dev` running in another terminal
```

`audit:layout` loads every page at phone (390px), tablet (768px) and desktop
(1440px) widths and fails on sideways scrolling, broken requests, page errors,
or content that stays hidden when JavaScript is off. It needs the Playwright
browser once: `npx playwright install chromium`.

## Project layout

```
content/
  publications/      one .md file per paper
  team/              one .md file per person, current and alumni
  robots/            one .md file per robot
  gallery/           one .md file per photo
  news/              one .md file per news item
  research/          one .md file per research area
src/
  app/               pages: / (home), /research, /publications, /team, /gallery, /news;
                     favicon (icon.png, apple-icon.png), sitemap, robots.txt, manifest
  components/        layout/ home/ publications/ team/ gallery/ shared/ ui/ motion/
  data/              loaders for content/, plus the research vision, site settings, nav
  lib/               markdown parsing, image sizes, SEO metadata, structured data
public/images/
  brand/             logo: carl-logo.png (header), carl-logo-light.png (footer)
  lab/               lab photos; lab-team-2026.jpg is the home photo and link preview
  team/              portraits, referenced from content/team/*.md
  robots/            robot photos, referenced from content/robots/*.md
  publications/      paper figures, referenced from content/publications/*.md
  gallery/           gallery photos, referenced from content/gallery/*.md
                     (some entries use photos from lab/)
docs/
  CONTENT.md         how to add and edit papers, people, robots, photos and news
  DESIGN.md          design system: colors, type, layout rules
scripts/
  layout-audit.mjs   responsive and no-JS checks
  check-links.mjs    internal link check over a running server
  assemble-standalone.mjs, serve-standalone.mjs   build packaging and preview
deploy/              deploy agent, release script, systemd units, sudoers rule, Apache vhost
.github/             CI, deploy, rollback, deploy-check and uptime workflows, templates, Dependabot
```

## How content becomes pages

Every page is generated at build time. The loaders in `src/data/` read the
markdown files, check the required fields, and sort them:

- Papers: newest year first; within a year published papers, then preprints,
  then workshop papers; then later `month` first, then title. Papers without a
  figure get a generated cover (`src/components/publications/paper-cover.tsx`).
- People: PI, Doctor of Philosophy, Masters, Researcher, Undergraduate, then
  alumni; by last name within a group. Alumni go by level (read from `degree`:
  Doctor of Philosophy, Masters, Researcher, Undergraduate), then last name.
  Nobody sets an order number.
- Robots: by maker, then model name.
- Gallery photos: grouped by `event` + `date` (both required), groups newest
  first, a year-only group after the dated groups of its year, photos by file
  name within a group. Dates share the news format (`src/lib/dates.ts`). Each
  photo's width and height are read from the file, so the grid keeps its real
  proportions. The groups pack into one shared grid: three or more photos take
  a full row, two take two cells, one takes one cell.
- News: newest `date` first. Items are never deleted: the home page shows the
  newest 7 (`HOME_NEWS_LIMIT` in `src/data/news.ts`), with an "All news" link
  once there are more, and `/news` lists every item, grouped by year with the
  month alone beside each item. The home section is
  hidden when there are none. An item's optional `paper` must name a file
  in `content/publications/`, and links to `/publications#<file-name>`.
- Research areas: in the order listed in `RESEARCH_AREA_ORDER`
  (`src/data/research.ts`); an area not listed follows, newest paper first.
  Each area's papers are computed: every paper whose `topics` include one of
  the area's `topics`, newest first, four shown on `/research` with a "Show N
  more" control that opens the rest in place. The section's layout follows
  from its figure's proportions.
- Publications: the year filter is kept in the address (`?year=2026`), so Back
  restores it; a `#paper` link to another year clears it. Authors who are on
  the Team page link to their card (`/team#<file-name>`).
- Team: "Human members", "Robot members", "Join or contact the lab" (`/team#join`,
  where the header's Contact link and the footer's "Join the lab" go), then
  "Alumni".

Counts and year ranges (the paper count and first–last year on Publications,
papers per year) are computed from the files. The footer's copyright year is the build year, replaced by the current
year in the browser.

A missing or invalid field stops `npm run build` and names the file and field,
so a broken entry never reaches the live site.

## Responsive layout

The layout is mobile-first with three working widths:

| Width | Layout |
|---|---|
| under 640px | single column for text and papers (paper figures hidden); people and robots two across; gallery groups in two masonry columns |
| 640–1023px | people and robots three across; gallery two; paper figures beside text |
| 1024–1279px | 12-column grid, 1200px max width; people three across, robots four, gallery three |
| 1280px and up | people and robots six across |

Below 768px the navigation moves into a menu sheet (a modal dialog: focus
stays inside, Esc closes it).

Navigation: Research, Publications, News, Team, Gallery, then Contact
(`/team#join`).

Check any layout change with `npm run audit:layout` before pushing.

## SEO

Everything is generated from the content files, so a new paper or person is
indexed with no extra work.

- **Titles and descriptions:** each page sets them through `pageMetadata()`
  in `src/lib/seo.ts`, which also writes the canonical URL and matching
  Open Graph / X (Twitter) tags. Titles read `<Page> | CARL Lab, UNH`. The
  home page sets its own canonical; the 404 page has none and is `noindex`.
- **Link previews:** the lab photo (`public/images/lab/lab-team-2026.jpg`),
  at full resolution, for every page (`OG_IMAGE` and `OPEN_GRAPH_BASE` in
  `src/lib/seo.ts`; Next merges metadata shallowly, so each page spreads them).
- **Structured data** (schema.org JSON-LD, `src/lib/structured-data.ts`):
  the lab as a `ResearchOrganization` within UNH, with its logo and GitHub;
  every paper as a `ScholarlyArticle` with authors (lab members linked to
  their `Person` by `@id`), venue (arXiv as publisher for a preprint), DOI and
  figure; every person as a `Person` with `@id` `/team#<file-name>`, linked to
  the lab (alumni with where they work now); the gallery
  as an `ImageGallery` with each photo's `dateCreated`; and a breadcrumb trail on each interior page.
- **Crawling:** `sitemap.xml` (`src/app/sitemap.ts`; each page's last change
  is the newest dated content on it: news for Home and News, paper news for
  Publications and Research, the newest gallery group for Gallery) and
  `robots.txt` (`src/app/robots.ts`).
- **Icons and install:** favicon (`src/app/icon.png`), Apple touch icon
  (`src/app/apple-icon.png`), web manifest (`src/app/manifest.ts`), theme color.
- **Speed:** static pages, responsive AVIF/WebP images, self-hosted fonts.

All absolute URLs come from `SITE.url` in `src/data/site.ts`; the lab's
Google Scholar and GitHub links in the footer come from `SITE.scholar` and
`SITE.github` in the same file. Set it to the
real domain before launch. After launch, submit `<domain>/sitemap.xml` in
Google Search Console.

## Deploying

Every push to `main` is built and checked by GitHub Actions; a deploy agent
on carl.cs.unh.edu picks up the verified build within a few minutes and
puts it live behind Apache. The server only makes outbound requests, so no
SSH access or deploy secrets are involved. A new paper or profile goes live
a few minutes after its pull request is merged, with no manual step.
Server setup, branch protection, rollback and uptime monitoring are in
[`docs/DEPLOY.md`](docs/DEPLOY.md).
