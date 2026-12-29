# Adding and editing site content

Papers, people, robots, gallery photos, news items and research areas are plain markdown files. To change
the site you add or edit one file, check it locally, and push. You never touch the code.

- [Quick reference](#quick-reference)
- [Adding a publication](#adding-a-publication)
- [Adding or updating a team profile](#adding-or-updating-a-team-profile)
- [Adding a robot](#adding-a-robot)
- [Adding a photo to the gallery](#adding-a-photo-to-the-gallery)
- [Adding a news item](#adding-a-news-item)
- [Editing a research area](#editing-a-research-area)
- [File names](#file-names)
- [Checking your change locally](#checking-your-change-locally)
- [Publishing your change](#publishing-your-change)
- [When the build fails](#when-the-build-fails)
- [Other content](#other-content)

---

## Quick reference

Which files to add, change or delete for each task. `<name>` is the file name
(see [File names](#file-names)); a markdown file and its image share it.

| Task | Files to touch |
|---|---|
| New paper | Add `content/publications/<year>-<name>.md`; optionally add `public/images/publications/<year>-<name>.jpg` (or `.png`) |
| Paper accepted after preprint | Edit its `content/publications/` file: change `venue`, add `doi`. Optionally add a news item |
| Remove a paper | Delete its `content/publications/` file and image; first fix any news item or research area that names it (see [Removing a paper](#removing-a-paper)) |
| New member | Add `content/team/<first-last>.md` and `public/images/team/<first-last>.jpg`. Optionally add a news item |
| Update a profile | Edit `content/team/<first-last>.md`; replace the photo under the same name (browsers and the server keep resized copies for up to a day, so the new photo can take that long to show everywhere; for an immediate change save it under a new name and update `image`) |
| Member leaves | Edit `content/team/<first-last>.md`: set `group: alumni`, add `degree` and `now`. Optionally add a news item |
| Remove a member entirely | Delete `content/team/<first-last>.md` and their photo (see [Removing a member](#removing-a-member)) |
| New robot | Add `content/robots/<maker>-<model>.md` and `public/images/robots/<maker>-<model>.jpg` |
| Remove a robot | Delete both of those files |
| New gallery photo | Add `content/gallery/<name>.md` and `public/images/gallery/<name>.jpg` |
| Remove a gallery photo | Delete both of those files |
| New news item | Add `content/news/<yyyy>-<mm>-<name>.md` |
| Fix a news item | Edit its `content/news/` file |
| Edit a research area | Edit `content/research/<name>.md`; its diagram is `public/images/research/<name>.jpg` |

---

## Adding a publication

Each paper is one file in `content/publications/`.

### 1. Copy the template

Copy `content/publications/_template.md` and name the copy
`<year>-<short-name>.md` (see [File names](#file-names)):

```
content/publications/2026-tail-safe.md
```

### 2. Fill in the fields

```markdown
---
title: "TAIL-Safe: Task-Agnostic Safety Monitoring for Imitation Learning Policies"
authors:
  - Riad Ahmed
  - Momotaz Begum
year: 2026
venue: "RSS"
venueFull: "Robotics: Science and Systems XXII (RSS 2026)"
arxiv: "2605.01195"
doi: "10.15607/RSS.2026.XXII.207"
topics: ["Safety", "Imitation learning"]
image: /images/publications/2026-tail-safe.jpg
imageAlt: "Overview of the monitor running alongside a learned policy"
---

One sentence, taken from the abstract, on what the paper does.
```

| Field | Required | What to put |
|---|---|---|
| `title` | yes | Exact paper title, in quotes |
| `authors` | yes | One name per line, in paper order |
| `year` | yes | Year of the venue, or of the arXiv post for a preprint |
| `venue` | yes | Short name: `ICRA`, `IROS`, `RSS`, `CoRL`, `RA-L`, `HRI`... Use `arXiv` for a preprint |
| `venueFull` | no | Full venue name, shown when hovering the venue tag |
| `type` | no | `published`, `preprint` or `workshop`. Leave blank to infer it from `venue` |
| `month` | no | 1–12. Orders papers of the same type within a year |
| `arxiv` | no | arXiv id only, e.g. `2605.01195` (not the full URL). Adds an `arXiv` button |
| `doi` | no | DOI of the published version, e.g. `10.1109/IROS...`. Adds a `Paper` button |
| `url` | no | Any other link: PDF or project page. Adds a `PDF` button if it ends in `.pdf` or is an `openreview.net/pdf` link, otherwise a `Website` button |
| `video` | no | YouTube **embed** link: `https://www.youtube-nocookie.com/embed/<id>` |
| `topics` | no | One to three short tags. Not shown on the page; they place the paper under a research area on `/research` (see [Editing a research area](#editing-a-research-area)) and are read by search engines |
| `image` | no | Path to the paper's figure (see step 3) |
| `imageAlt` | if `image` set | A short description of the figure |

The text under the closing `---` is the one-line summary. Write one plain
sentence from the abstract. No numbers, no success rates, no words like
"novel" or "state-of-the-art".

Put quotes around any value that contains a colon, like most titles. Leave
`year` and `month` as plain numbers, without quotes.

The title links to the paper: the DOI if there is one, otherwise `url`, otherwise
arXiv. A `video` adds a Video button that opens the video under the paper.
For `<id>`, take the part after `watch?v=` in a normal YouTube link.

### 3. Add the figure (optional)

Use the paper's overview figure, usually Figure 1.

- Save it as PNG or JPG, at most 1600px wide.
- Name it the same as the markdown file:
  `public/images/publications/2026-tail-safe.jpg`
- Set `image:` to that path, starting from `/images/...`.

Papers without a figure get a generated cover instead: a bundle of drawn
lines that is different for every paper, with the venue and year, and the
short name before the title's colon (for example `TAIL-Safe`) when there is
one. The pattern comes from the file name, so it stays the same until the file
is renamed.

### How papers are ordered

You never set the order by hand. The site sorts by:

1. year, newest first
2. within a year: published papers, then preprints, then workshop papers
3. `month`, later months first; papers without a month come after those with one
4. title

`type` is inferred from `venue`: `arXiv` is a preprint (its tag reads
`Preprint`), any venue containing "Workshop" is a workshop paper, anything else
is published. When a preprint is accepted, change `venue` (and add `doi`) and
it moves up automatically.

The year filters, paper counts and year range, and the search-engine data all
update from these files. Each paper also has its own link,
`/publications#<file-name>`, which news items and the Research page use to point
at it. A chosen year filter shows in the address as `/publications?year=2026`, so
the browser's Back button restores it and the link can be shared.

Authors whose name matches a file in `content/team/` exactly (same spelling) link
to that person on the Team page.

### Removing a paper

Delete its markdown file and its image. Other files can point at a paper by
its file name, and the build stops if what they point at is gone. Before
deleting, search the `content/` folder for the paper's file name and fix each
match:

- **A news item** with `paper: <file-name>`: delete the `paper:` line, so the
  sentence stays as plain text. Keep the news item itself.
- **A research area** with `figure: <file-name>`: pick another of the lab's
  papers for the diagram, or delete the `figure:`, `image:`, `imageAlt:` and
  `caption:` lines.
- **A research area topic** used by no other paper: if the paper was the only
  one with a topic that a research area lists in `topics`, remove that topic
  from the area, or the build stops with `Unknown topic`.

---

## Adding or updating a team profile

Each person is one file in `content/team/`, including alumni.

### 1. Copy the template

Copy `content/team/_template.md` to `content/team/<first-last>.md`, e.g.
`content/team/jane-doe.md`.

### 2. Add a photo

- Portrait orientation (about 4:5), face in the upper third, plain background
  if possible.
- JPG, at least 800px wide, under 1 MB.
- Save it as `public/images/team/<first-last>.jpg`.

Without a photo the card shows the person's initials.

### 3. Fill in the fields

```markdown
---
name: Jane Doe
group: phd
image: /images/team/jane-doe.jpg
funFact: One short line about you.
email: jane.doe@unh.edu
scholar: https://scholar.google.com/citations?user=XXXX
linkedin: https://www.linkedin.com/in/XXXX/
github: https://github.com/XXXX
twitter: https://x.com/XXXX
orcid: https://orcid.org/0000-0000-0000-0000
website: https://example.com
---
```

| Field | Required | What to put |
|---|---|---|
| `name` | yes | Full name as it should appear |
| `group` | yes | `pi`, `phd`, `masters`, `researcher`, `undergrad` or `alumni` |
| `role` | PI only | The PI's title; nobody else sets it (see below) |
| `image` | no | Path to the photo, starting from `/images/...` |
| `funFact` | no | One short line |
| `email` | no | Address only, no `mailto:` |
| `scholar`, `linkedin`, `github`, `twitter`, `orcid`, `website` | no | Full URLs |
| `degree` | alumni | Exactly one of `phd`, `masters`, `researcher`, `undergrad`; no major, no year |
| `now` | alumni | Where they went, e.g. `RAI Institute` |

Each link you fill in appears as an icon button on the card (`twitter` shows
as an X icon). Leave a field blank to hide its button.

Text below the closing `---` is shown only for the PI, under the title line.
Leave it out if it would only repeat the title; recruiting is covered by the
Team page's "Join or contact the lab" section.

### How people are ordered

The Team page has four sections, in this order: "Human members" (the PI
first, then everyone else in the lab), "Robot members", "Join or contact the
lab" and "Alumni". You can link to them as `/team#humans`, `/team#robots`,
`/team#join` and `/team#alumni`. The header's "Contact" link and the footer's
"Join the lab" link go to `/team#join`. Each person also has their own link,
`/team#<file-name>`, e.g. `/team#jane-doe`.

The sentence under the page title names the PI and the student levels that
currently have someone in them, so it updates itself.

You never number anyone. The site sorts everyone by these rules:

1. Group: PI, Doctor of Philosophy, Masters, Researcher, Undergraduate,
   then alumni.
2. Within a group: by last name.
3. Alumni: by level (read from `degree`) in the order Doctor of Philosophy,
   Masters, Researcher, Undergraduate; within each level, by last name.

The label under each name comes from the group, and every person's label has
the same form, the level only:

| `group` / alumni `degree` | Label shown |
|---|---|
| `phd` | Doctor of Philosophy |
| `masters` | Masters |
| `researcher` | Researcher |
| `undergrad` | Undergraduate |

Only the PI sets `role:`; the build stops if any other file sets it. For the
PI, `Principal Investigator` follows the role on the same line, unless the
role is already that.

### Moving someone to alumni

Change `group:` to `alumni`, and add `degree:` and `now:`. Alumni appear in
the list near the bottom of the Team page as name, level and where they went;
their photo, fun fact and link buttons are not shown there. Set `degree` to
the level the person held in the lab, exactly one of `phd`, `masters`,
`researcher` or `undergrad`, with no major or year:

```yaml
group: alumni
degree: phd
now: RAI Institute
```

The page shows the matching label (`Doctor of Philosophy`, `Masters`,
`Researcher`, `Undergraduate`). Any other value stops the build with an error
naming the file.

### Removing a member

Someone who has left the lab should normally be moved to alumni (above), not
removed. Remove a profile only when it was added by mistake or the person asks
to be taken off the site.

1. Delete `content/team/<first-last>.md`.
2. Delete their photo, `public/images/team/<first-last>.jpg`.

Nothing else needs to change, and the build does not stop:

- **Publications.** Their name stays in each paper's author list, as plain text
  instead of a link to the Team page. Do not remove them from `authors`.
- **News.** Items that name them (joined, graduated) stay as they are. News
  sentences are plain text and never link to a profile.
- **Gallery.** Photos and their `alt` text are not affected. Delete or edit a
  photo separately if the person asked for that.
- **Links.** Their link, `/team#<first-last>`, no longer jumps to anyone; the
  Team page still opens.

Do not remove or rename the PI's file, `content/team/momotaz-begum.md`: the
home page links to it by that name.

---

## Adding a robot

Each robot is one file in `content/robots/`. It appears as a photo tile on
the Team page under "Robot members".

1. Save a photo (white background works best) as
   `public/images/robots/<maker>-<model>.jpg`, e.g.
   `public/images/robots/boston-dynamics-spot.jpg`.
2. Copy `content/robots/_template.md` to `content/robots/<maker>-<model>.md`:

```markdown
---
name: Spot
maker: Boston Dynamics
use: Mobile manipulation
image: /images/robots/boston-dynamics-spot.jpg
---
```

| Field | Required | What to put |
|---|---|---|
| `name` | yes | Model name |
| `maker` | yes | Manufacturer |
| `use` | yes | What the lab uses it for, a few words |
| `image` | no | Path to the photo, starting from `/images/...` |

Without an image the tile shows the robot's name. Robots are listed by maker,
then model name.

### Removing a robot

Delete its markdown file in `content/robots/` and its photo in
`public/images/robots/`. No other file refers to a robot, so nothing else
needs to change. Gallery photos that show the robot stay.

---

## Adding a photo to the gallery

Each photo is one file in `content/gallery/`.

1. Save the photo as JPG or PNG (other formats stop the build), at most 2400px
   wide, in `public/images/gallery/`, e.g.
   `public/images/gallery/icra-2026-booth.jpg`.
2. Copy `content/gallery/_template.md` to `content/gallery/icra-2026-booth.md`.
3. Fill it in:

```markdown
---
image: /images/gallery/icra-2026-booth.jpg
alt: Lab members at the CARL booth at ICRA 2026
event: "ICRA 2026"
date: "2026-06"
---
```

| Field | Required | What to put |
|---|---|---|
| `image` | yes | Path to the photo, starting from `/images/...` |
| `alt` | yes | What is in the photo, for screen readers and search engines |
| `event` | yes | What the photo is from, in a few words, with full names: `IROS 2023`, `Mostafa Hussein's graduation dinner`. For an everyday lab photo, use `In the lab` |
| `date` | yes | When it was taken: `2026` (year), `2026-06` (year and month) or `2026-06-14` (full date), in quotes. Write only what you know: if the month is not known, give the year alone |

**How photos group.** Photos with the same `event` *and* the same `date` show
together under one heading, such as "IROS 2023 · Oct 2023". Spell the event
and the date exactly the same in each file of a group; a different spelling or
date starts a new group. Groups run newest first. A group dated by year alone
comes after the groups of that year that have a month. Inside a group, photos
run by file name, so name the files so they sort the way you want (no numbering
needed).

**How groups are laid out.** On a computer the photos are laid out in rows,
in date order. Every photo in a row has the same height and keeps its own
proportions, so the row fills the page width with no gaps; portrait and
landscape both work. A row holds about three landscape photos' worth. Groups of
up to three photos stay together and can share a row with the groups next to
them; a larger group gets rows of its own, split evenly. Each group starts
with its heading. On a phone, photos run two across, cropped to the same
shape, and a group's odd last photo runs the full width. You never set the
layout; it comes from the photos' sizes. There are no captions, so make `alt`
descriptive and use people's full names.

Clicking a photo opens a full-screen viewer: arrow buttons, arrow keys or
swipe to move, thumbnails along the bottom, Esc or a click beside the photo to
close. Next and previous move through the whole gallery in page order, and the
viewer shows the event and date of the open photo. Each photo gets its own link
(`/gallery#<file-name>`) that opens straight to it; each year has one too
(`/gallery#2023`).

### Removing a gallery photo

Delete its markdown file in `content/gallery/` and its image in
`public/images/gallery/`. No other file refers to a gallery photo, so nothing
else needs to change. The rows rearrange themselves, and if it was the last
photo of its group, the group's heading goes too. Its link,
`/gallery#<file-name>`, then opens the gallery at the top.

---

## Adding a news item

Each news item is one file in `content/news/`: one dated sentence, such as a
paper accepted, a talk given, or someone graduating.

- **Never delete old news.** Every item is kept permanently; it is the lab's
  record over time.
- The home page shows the **latest 7** under "News", newest first. Once there
  are more than 7, an "All news" link appears there.
- **Everything is on `/news`**, the full list, newest first and grouped under
  a heading for each year, so older items stay reachable.

With no news files, the home section is hidden.

1. Copy `content/news/_template.md` and name the copy
   `<yyyy>-<mm>-<short-name>.md`, using the item's year and month (see
   [File names](#file-names)), e.g.
   `content/news/2026-12-iclr-2027-policy-failures.md`. If only the year is
   known, name it `<yyyy>-<short-name>.md`, e.g.
   `content/news/2023-paul-gesel-graduated.md`.
2. Fill it in:

```markdown
---
date: 2026-12
text: '"Detecting and Explaining Robot Policy Failures from Sparse Internal Features" was accepted to ICLR 2027.'
paper: 2027-explaining-policy-failures-sparse-features
---
```

Start the sentence with the paper's title or the person's name, and keep the
wording the other items use: `... was published at IROS 2026.`, `... was posted
on arXiv.` (for a preprint), `Jane Doe joined the lab as a Masters student.`,
`Jane Doe graduated with a Doctor of Philosophy.`

| Field | Required | What to put |
|---|---|---|
| `date` | yes | `YYYY-MM` or `YYYY-MM-DD`, no quotes. Shown as `Dec 2026` on the home page, and as `Dec` under the `2026` heading on `/news`. If only the year is known, write `YYYY`, e.g. `2023`: the home page shows `2023`, and `/news` lists it under 2023 with no month. Do not guess a month |
| `text` | yes | One plain sentence, in quotes. Use single quotes when the sentence contains double quotes, as above |
| `paper` | no | The paper's file name in `content/publications/`, without `.md`. Only items with `paper` link anywhere: the sentence links to that paper on the Publications page |

Items without `paper` show as plain text. Items are sorted by `date`, newest
first; you never number them. An item with only a year comes after the items
of that year that have a month. Add the paper's own file first if it is not on
the site yet.

### Editing or removing a news item

To fix a mistake (wrong date, wording, or paper), edit the item's file. If you
change `date`, the item moves to its new place by itself. Renaming the file is
optional; if you do, keep the `<yyyy>-<mm>-<short-name>` pattern.

Do not delete an item because it is old. Delete one only if it is wrong
altogether (the event never happened) or is a duplicate of another item: delete
its file in `content/news/`. Nothing else refers to news items, so nothing else
needs to change. The home page then shows the next newest item, and the
"All news" link disappears if 7 or fewer items remain.

---

## Editing a research area

Each research area on `/research` is one file in `content/research/`. The home
page lists the same areas, linking to each one's section.

```markdown
---
title: "Run-time safety monitoring"
topics: ["Safety", "Run-time monitoring", "Failure detection", "Safe control"]
figure: 2026-tail-safe
image: /images/research/safety-monitoring.jpg
imageAlt: "TAIL-Safe system diagram. Top left: multi-view photos of a Franka arm ..."
caption: "Rollouts of a trained flow policy in a Gaussian Splatting digital twin train ..."
---

Task success has historically been the primary measure of policy performance
in imitation learning. ...
```

| Field | Required | What to put |
|---|---|---|
| `title` | yes | The section heading, in quotes |
| `topics` | yes | Paper `topics` values that belong to this area, copied exactly from files in `content/publications/` |
| `figure` | no | File name of the paper in `content/publications/`, without `.md`, that the area's diagram comes from. It is credited under the diagram. Without `image`, that paper's own `image` is shown |
| `image` | no | The area's diagram, e.g. `/images/research/safety-monitoring.jpg`. Needs `figure` (the paper it comes from) and `imageAlt` |
| `imageAlt` | with `image` | What the diagram shows, concretely: its panels, arrows and labels |
| `caption` | no | One or two sentences under the diagram, taken from the paper's own figure caption |
| `link` | no | One external link, shown as a button under the text: `label` (the button text) and `url` (must start with `https://`). See below |

**The diagram.** Use the method overview, pipeline or teaser figure of one of the
lab's papers in the area, the figure that explains the idea, never a results
plot. Take it at full resolution from the paper's arXiv source
(`https://arxiv.org/e-print/<id>`, a tar archive with the figure files). Save
it as a JPEG at least 1600px wide when the source allows (2400px is plenty),
named after the area file: `public/images/research/<file-name>.jpg`. Strip the
metadata and trim any white margin. A PDF figure can be converted with
`pdftoppm -r 300 -png -singlefile figure.pdf out`. A diagram at least 1.2 times
wider than tall runs across the page under the text and papers; a taller one
sits beside the text.

**The text** under the closing `---` is one to three paragraphs in the lab's
voice ("we"). Write it from the abstracts and introductions of the area's
papers, keeping their phrasing and naming the methods, systems and robots they
name: why the problem matters, what makes it hard, and what the lab is doing
about it. It is a statement of direction, not a summary of each paper; the
paper list carries the rest. No numbers or success rates. Plain text only; a
blank line starts a new paragraph.

A `link` is written on three lines:

```markdown
link:
  label: "Visit RahaTech"
  url: "https://rahatechllc.com/"
```

The build fails if `label` is missing or `url` is not an `https://` address.

**Papers are never listed by hand.** An area shows every paper whose `topics`
include one of the area's `topics`, newest first (the Publications order). The
newest four appear; when there are more, a "Show N more" control under them
opens the rest in place. A new
paper appears under an area as soon as its `topics` match, and a paper can sit
under more than one area. Each title links to the paper on Publications.

**Order.** Areas appear in the order listed in `RESEARCH_AREA_ORDER` in
`src/data/research.ts`. A new file not in that list still appears, after the
listed ones, ordered by its newest paper. To place it elsewhere, add its file
name to the list.

To add an area, copy `content/research/_template.md` to
`content/research/<short-name>.md`. The file name is also the section's link,
`/research#<file-name>`, used by the home page, so renaming a file changes that
link.

The statement at the top of `/research` is `RESEARCH_VISION` in
`src/data/research.ts`. Like the area text, it is drawn from the lab's papers.

---

## File names

All file names are lowercase, with words separated by single hyphens: no
spaces, underscores, accents or version suffixes like `-v2` or `-new`. Photos
are `.jpg`; use `.png` only for diagrams, line art and logos with a
transparent background. A markdown file and its image share the same name.

| Folder | Pattern | Example |
|---|---|---|
| `content/publications/`, `public/images/publications/` | `<year>-<short-name>`: the paper's own short name if it has one (usually before the colon), otherwise two to five distinctive words from the title | `2026-tail-safe.md`, `2026-tail-safe.jpg` |
| `content/team/`, `public/images/team/` | `<first-last>` | `jane-doe.md`, `jane-doe.jpg` |
| `content/robots/`, `public/images/robots/` | `<maker>-<model>`, matching the `maker` field | `boston-dynamics-spot.md`, `boston-dynamics-spot.jpg` |
| `content/gallery/`, `public/images/gallery/` | `<event-or-subject>-<year>` | `icra-2026-booth.md`, `icra-2026-booth.jpg` |
| `content/research/` | the area's short name; also its link, `/research#<file-name>` | `safety-monitoring.md` |
| `content/news/` | `<yyyy>-<mm>-<short-name>`, the item's year and month; `<yyyy>-<short-name>` when only the year is known | `2026-12-iclr-2027-policy-failures.md`, `2023-paul-gesel-graduated.md` |
| `public/images/lab/` | what the photo shows | `lab-team-2026.jpg` |
| `public/images/brand/` | `carl-logo` plus a variant | `carl-logo-light.png` |

---

## Checking your change locally

You need Node.js 22 or newer. Once:

```bash
npm install
```

Then:

```bash
npm run dev
```

Open http://localhost:3001 and look at the page you changed. Check it on a
phone-width window too (narrow the browser, or use the browser's device mode).

Before pushing, run the build. It checks every content file, and fails if an
`image:` path does not match a file in `public/`. Look at the page as well, to
confirm the photos are the right ones and crop well:

```bash
npm run build
```

---

## Publishing your change

```bash
git checkout -b add-tail-safe-paper
git add content/ public/images/
git commit -m "Add TAIL-Safe paper (RSS 2026)"
git push -u origin add-tail-safe-paper
```

Open a pull request. Once it is merged into the main branch, the site is
rebuilt and deployed automatically and the change goes live within a few
minutes. Visitors who already had the page open may
need to reload.

---

## When the build fails

The error names the file and the field. Common ones:

| Error | Fix |
|---|---|
| `Missing required frontmatter "title"` | Add the field, or check its spelling |
| `Missing "authors" list` | Put each author on its own line starting with `  - ` |
| `Unknown group "PhD"` | Use lowercase: `phd`, `masters`, `undergrad`... |
| `Alumni "degree" ... expected one of phd, masters, researcher, undergrad` | Set `degree:` to exactly one of those, with no major or year |
| `"role" is set ... only the PI may set it` | Delete the `role:` line; the label comes from `group` |
| `sets "image" without "imageAlt"` | Add an `imageAlt:` line |
| `Unknown type "Workshop"` | Use lowercase: `published`, `preprint` or `workshop` |
| `Missing required numeric frontmatter "year"` | Write the year as a plain number, without quotes |
| `Missing file "public/images/..." for "image"` | The `image:` path does not match a file in `public/`. Check the spelling and extension (`.jpg` vs `.png`) |
| `no such file or directory` with a gallery image path | The `image:` path does not match a file in `public/` |
| `Cannot read image size` | Save the gallery photo as JPG or PNG |
| `Missing required frontmatter "date"` in a news file | Add a `date:` line, e.g. `date: 2026-12` |
| `Missing required frontmatter "date"` in a gallery file | Add a `date:` line with when the photo was taken, e.g. `date: "2023-10"`, or the year alone if that is all you know |
| `Missing required frontmatter "event"` in a gallery file | Add an `event:` line, e.g. `event: "IROS 2023"`, or `event: "In the lab"` for an everyday lab photo |
| `Invalid "date" ... expected YYYY, YYYY-MM or YYYY-MM-DD` | Write the date as `2023`, `2026-12` or `2026-12-05`: four-digit year, then a two-digit month and day if known |
| `Missing required frontmatter "text"` in a news file | Add the `text:` line with the sentence in quotes |
| `Unknown topic "..."` in a research file | Each `topics` value must be copied exactly from a paper's `topics` in `content/publications/` |
| `Missing "topics" list` in a research file | Add at least one topic |
| `"figure" ... has no "image"` | Pick a paper that has a figure, or leave `figure` blank |
| `Unknown paper "..."` | `paper:` must be a file name in `content/publications/` without `.md`. Check the spelling, or add the paper first |
| A YAML error near a title | Put the title in double quotes |

---

## Other content

These change rarely and live in code:

| File | Holds |
|---|---|
| `src/data/research.ts` | the statement at the top of `/research`, and the order of the research areas |
| `src/data/site.ts` | lab name, email, address, Google Scholar and GitHub links, site URL |
| `src/data/nav.ts` | navigation links (Research, Publications, News, Team, Gallery; "Contact" after them goes to `/team#join`) |
| `public/images/lab/lab-team-2026.jpg` | the photo on the home page, also used for link previews |
| `public/images/brand/` | the logo: `carl-logo.png` in the header, `carl-logo-light.png` in the dark footer |
| `src/app/icon.png`, `src/app/apple-icon.png` | the browser tab icon and the phone home-screen icon |
