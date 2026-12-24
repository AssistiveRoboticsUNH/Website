---
name: CARL — Cognitive Assistive Robotics Lab
description: University robotics lab at UNH; imitation learning, visuomotor control, run-time safety monitoring
colors:
  ink-950: "#06131f"
  ink-900: "#0a2240"
  ink-800: "#143054"
  ink-700: "#24486f"
  ink-500: "#5d7794"
  slate-600: "#4b5563"
  slate-400: "#667283"
  line: "#e4e8ed"
  fog: "#f4f6f9"
  white: "#ffffff"
  crimson: "#c8102e"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(2.25rem, 4.2vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(1.75rem, 2.4vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.3
  wordmark:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.65
  lead:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "1.125rem"
    lineHeight: 1.6
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.02em"
  label-sm:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    letterSpacing: "0.02em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  full: "9999px"
---

# Design System: CARL Lab

## 1. Overview

**Creative north star: "The real lab."** CARL is a robot-learning research lab:
imitation learning, visuomotor control, run-time safety monitoring, and
demonstration generation. Its credibility comes from things that exist: the
robots in Kingsbury Hall, the papers and their venues, the people. The site's job
is to show those plainly, with as little prose as possible.

The lab does not cite success rates or grant figures anywhere on the site.

The previous build failed on exactly the tells that make a site read as a generic template:
a tiny uppercase eyebrow above every section, `01/02/03` markers where there is no
sequence, a red hairline stamped on the corner of every card, four identical centered
cards repeated section after section, a full-bleed navy band on every page header, and
hover-lift on every surface. This system forbids all of them by name.

**Key characteristics**
- Technical without coldness — a working lab, not a brochure about robotics.
- Every claim sits beside its proof in the same viewport: a venue or a platform name.
- Restraint carries authority. The page is mostly white; type size is capped; color is
  rationed.

## 2. Colors

One neutral family (navy-to-white) plus exactly one accent (crimson). Navy is the
*neutral* — the color of text, buttons, and the footer. Crimson is not a UI
color; it is an emphasis device used at most once per page.

### Neutral ramp — "Harbor"
| Token | Hex | Role |
|---|---|---|
| `ink-950` | `#06131f` | Footer, and the full-screen gallery viewer. The single darkest surface on the site. |
| `ink-900` | `#0a2240` | Display headings on white; primary button fill. |
| `ink-800` | `#143054` | Primary button hover; secondary dark surface. |
| `ink-700` | `#24486f` | Links on white; icon strokes; chart/diagram strokes. |
| `ink-500` | `#5d7794` | Body copy on dark surfaces (never pure white at body size). |
| `slate-600` | `#4b5563` | Body copy on light surfaces. |
| `slate-400` | `#667283` | Mono labels, captions, metadata on light. Darkened from `#8b97a6` (2.97:1) to pass 4.5:1 on white and fog. |
| `line` | `#e4e8ed` | 1px borders and rules. Never a shadow where a rule will do. |
| `fog` | `#f4f6f9` | The only tinted light surface — section breaks, card fills. |
| `white` | `#ffffff` | Default page ground. |

### Accent — "Crimson" `#c8102e`
Replaces the old `#cc0000`, which was a pure web red: it vibrated against navy, went
muddy at small sizes, and — because it was applied to every card hairline, every badge,
and every button — did the opposite of marking anything as important.

**The One Crimson Rule.** At most one crimson moment per *page*, not per viewport.
Legal uses, pick exactly one per page:
1. a single emphasized word inside that page's main headline, or
2. one status/flagship badge, or
3. the active state of one filter control that the visitor themself just set.

Crimson is never: a button fill, a card border, a section eyebrow, a bullet dot, a
resting link color, an underline, or a repeating tag color. If it appears twice on a
page, one instance is a bug.

### Applying color
- Page ground is white. `fog` breaks up long pages; it is the *only* alternative light
  surface — no gray-100, no white-on-white cards with shadows.
- **One dark surface exists in the page itself: the footer** (`ink-950`). Every page,
  Home included, opens on white. The gallery's full-screen photo viewer also sits on
  `ink-950`, as an overlay above the page; the mobile menu dims the page with
  `ink-950` at 50%.

  Two earlier patterns are retired. A navy band at the top of every interior page
  made them look like slides from one template. A dark Home hero
  carrying a slogan headline and two buttons was worse: no academic lab surveyed (§7)
  opens that way — Cornell EmPRISE, CMU RCHI, and UW Personal Robotics all open with the
  lab's own name, a plain-prose mission in a narrow column, and one real photograph on
  white. The dark-hero shape is a startup landing page, and it read as one.
- On dark surfaces: headings `#ffffff`, body `ink-500`-lightened (`rgba(255,255,255,0.68)`),
  rules `rgba(255,255,255,0.12)`.
- Venue badges in the publication list use the neutral ramp, not a rainbow. The old
  per-venue color map (orange arXiv, purple NeurIPS, cyan CoRL…) is retired: ten hues
  with no meaning is decoration pretending to be information. Venue is set in mono type
  on `fog` with a `line` border; the *year* carries the only visual sort.

## 3. Typography

| Role | Face | Spec | Used for |
|---|---|---|---|
| Display | Bricolage Grotesque 600 | `clamp(2.25rem, 4.2vw, 3.5rem)` / 1.08 / -0.02em | Page's one H1 |
| Headline | Bricolage Grotesque 600 | `1.75rem`–`2rem` / 1.15 | Section headings |
| Title | Bricolage Grotesque 600 | `1.0625rem` / 1.3 | Card and entry titles |
| Body | Public Sans 400 | `1rem` / 1.65, max `68ch` | All running copy |
| Lead | Public Sans 400 | `1.125rem` / 1.6, max `58ch` | One paragraph under an H1 |
| Label | IBM Plex Mono 500 | `0.75rem` / 0.02em | Real metadata only |
| Label small | IBM Plex Mono 500 | `0.6875rem` / 0.02em | Metadata in dense furniture: the menu's email, venue chips, the footer copyright line |
| Wordmark | Bricolage Grotesque 600 | `1.375rem` / -0.02em | Retired: the mobile menu sheet now carries the logo image, in the same spot as the header's |

**Logo.** The header and footer carry the CARL logo as an image, `32px` tall:
`public/images/brand/carl-logo.png` on the white header, `carl-logo-light.png` on
the dark footer. The browser icon is a separate robot-head mark
(`src/app/icon.png`, 64px; `src/app/apple-icon.png`, 180px).

**The No-Eyebrow Rule.** No tracked uppercase label sits above a heading. `WHAT WE STUDY`,
`WHO WE ARE`, `OUR PEOPLE`, `FUNDED PROJECT`, `ACTIVE WORK` — all deleted. A heading
introduces its own section.

**Label is for data, not decoration.** Mono type is legal on: a year (`2025`), a venue
(`IROS`), a platform name in a spec list, an arXiv id. It is illegal on: a sentence, a section title, a button, a person's
role, or any word chosen to look technical.

**One H1 per page, and it is the only display-size type on that page.** Section headings
step down to Headline. Nothing else competes.

## 4. Elevation

**Flat-by-default.** Surfaces rest at zero elevation. Depth comes from a `line` border, a
`fog` fill, or a real photograph — never an ambient shadow. A shadow may appear *only* as
a response to pointer interaction on a surface that is genuinely a link, and only as
`0 2px 10px rgb(6 19 31 / 0.06)`.

**No hover-lift.** `hover:-translate-y-0.5` on cards, buttons, tags, and paper entries is
retired sitewide. An interactive surface signals itself by changing its border to
`ink-700` and its title to `ink-900` — a change of state, not a jump in space.

## 5. Layout and placement

### Grid
- **One container everywhere** (`Container`, `src/components/layout/container.tsx`):
  `max-width: 86rem` (`max-w-page`) with a fluid gutter `clamp(1.5rem, 0.5rem + 3vw, 3rem)`
  (`px-gutter`), so the content box is 1280px from a 1376px window up, and the gutter
  grows from 24px on phones to 48px on desktops. Header, footer, every page and every
  section use it; nothing sets its own max-width or side padding. A full-bleed element
  on phones uses `-mx-gutter px-gutter`.
- 12-column grid, mostly from ≥1024px, `3rem` gaps (`2rem` inside cards and tiles).
  Genuine pairs split earlier: a publication row's figure and text from ≥640px (the
  figure is hidden on phones); the alumni list (two columns), news rows and a
  figureless research area's text and papers from ≥768px; a research area's text and
  figure, or text and papers, from ≥1024px. The PI's photo and details sit side by side
  at every width, a compact row. Below that, single column.
- **Asymmetry is the default.** A 6/6 split is the template look. Use 7/5 or 5/7 — the
  text column and the media column should not be the same width.
- **Wide screens use the width.** A 1280px box with a 68ch text column alone in it reads
  as broken. Text keeps its measure, and the space beside it goes to something real:
  the Home photo beside the mission text, a year rail beside a dated list, a
  publication's venue and links in their own column.
- **The rail** (`Rail`, `src/components/layout/rail.tsx`) is the shape for dated lists
  (News page years, Publications years and filter, the Home news block). From ≥1024px
  the label (a mono year with its count, or the "News" heading) takes 2 of 12 columns
  and stays in view while its list scrolls; the list takes the other 10. A `line` rule
  runs across both at the top of each group. Below 1024px the label sits over its list.
  News sentences may run to 88ch (they are single headline sentences, not body copy),
  so most fit one line on desktop.

### Vertical rhythm
Three steps, as tokens in `globals.css`, each a utility (`py-section`, `mt-block`,
`mt-heading`, …). A gap is one of these or an item gap inside a component; there are
no one-off section paddings.

| Step | Token | Value | Use |
|---|---|---|---|
| Section | `--spacing-section` | `clamp(3.5rem, 2.5rem + 3vw, 5.5rem)` (56–88px) | Home sections (white → fog), each page's bottom padding before the footer, the 404 page |
| Block | `--spacing-block` | `clamp(2.5rem, 2rem + 1.5vw, 3.5rem)` (40–56px) | Page header top and bottom, Team sub-sections (with a `line` rule), between gallery events, between the Home text and photo when stacked |
| Heading | `--spacing-heading` | `1.5rem` | A section heading to the list or grid it labels; the rule under a page header to the first content |

Inside components: a heading to its paragraph `1rem`; paragraph to its following link or
button `1.5rem`; list rows `1.25rem` top and bottom (`1.5rem` from ≥1024px) with a
`line` rule between; publication rows `1.5rem` / `2rem` ≥640px; photos in a gallery row
`1rem` apart (`0.5rem` on phones). A heading is always nearer its own content than the
content above it: the heading step is never larger than the block step around it.

Two adjacent sections never both sit on `fog`. The pattern white → fog → white is legal;
fog → fog is not.

### Placement rules
1. **The page's first screen states what the lab does in one sentence and shows one real
   thing.** No section grid above the fold.
2. **A photo is either full-bleed or aligned to the grid — never a rounded card floating
   in the middle of a section.** The Home photograph is 5:4 with a mono caption. From
   ≥1280px it takes 7 of 12 columns beside the title, mission text and research-area
   list (5 columns), its top on the title's and the list closing near its bottom; at
   1024–1279px it runs the full container width under the text and the area list; on
   phones and tablets it comes between the mission text and the area list. Interior
   photos align to column edges.
   No scrim, no gradient, no text set over a photograph.
3. **Proof sits with its claim.** A research area links to the papers behind it.
4. **No more than two repetitions of a grid pattern per page.** If a page needs a third
   list, it gets a different shape: a rule-separated list, a two-column definition list,
   or running prose.
5. **Lists of real records (papers, team, news) are rows, not cards.** A row with a mono
   year, a title, and an author line reads as a record; the same content in a rounded
   card with a shadow reads as marketing.

## 6. Components

### Buttons
- Primary: `ink-900` fill, white text, `8px` radius, `0.75rem 1.5rem` padding, `0.875rem`
  weight 500.
  Hover `ink-800`. Focus: 2px `ink-900` ring, 2px offset.
- Secondary: transparent, `1px line` border, `ink-900` text. Hover border `ink-700`.
- Buttons never carry crimson, never lift, never scale, and never take a gradient.
- Max two buttons in any one block; the second is always the quieter one.

### Cards and rows
- Radius `10px`, `1px line` border, white or `fog` fill, flat.
- No corner hairline, no numbered marker, no icon badge in the corner.
- A card holds a title, ≤3 lines of body, and at most one metadata line.
- Prefer a row (rule-separated) to a card whenever the content is a record.

### Navigation
- Sticky header, `72px` tall, solid white with a `line` bottom border on **every**
  route, Home included. A transparent-over-hero header was built and removed: the
  header sits in normal flow, so "transparent" resolves to the white page behind it and
  the white wordmark rendered white-on-white on mobile. Every academic peer surveyed
  (§7) uses a solid bar; matching them costs nothing and deletes a scroll listener.
- Left: the logo image (`carl-logo.png`, `32px` tall). At ≥1024px a `1px line` divider
  and the full lab name in body `0.875rem` `slate-600` follow it.
- Links (`Research · Publications · News · Team · Gallery`, then `Contact`, which
  goes to the Team page's "Join or contact the lab" section, `/team#join`), shown at ≥768px: `slate-600`, hover `ink-900`, active page marked with a `2px ink-900` underline
  offset `6px` — not a pill, not a background fill.
- No CTA button in the navigation. `Contact` is a plain link in the same style as the
  other nav items — a bordered pill there is the clearest borrowed-from-SaaS tell a lab
  site can carry, and no academic peer surveyed (§7) has one.
- Below 768px: a sheet flush with the top and both sides of the screen, over a dimmed
  scrim. Its top row is the header's own height, with the logo in the same place and an
  X where the menu button was, so nothing jumps. Below it, links at `1.25rem` separated
  by `line` rules, and the contact block (`Contact` plus the lab email, on `fog`,
  linking to `/team#join`). The sheet has a `line` bottom border and no shadow. It is a
  native modal `<dialog>`: focus stays inside it, Esc or a click on the scrim closes
  it, and focus returns to the menu button.

### Footer
`ink-950`, three equal columns at ≥1024px (so the department name never wraps): the
light logo and lab email; the page links plus "Join the lab" (`/team#join`), Google
Scholar and GitHub, set in two columns; the address. The columns carry no headings — a list
of links and a postal address name themselves, and a mono `PAGES` above them would be
an eyebrow. Links are body small `white/70`, hover white. A `white/10` rule sits above
the copyright line.

### Publication row
`[figure 16:10] [title, Title face] [authors, body small, slate-600] [one-line summary] [venue chip] [link chips]`,
separated by `line` rules, grouped under a mono year heading with the paper count.
The figure takes 4 of 12 columns at ≥640px and 3 at ≥1024px, and is hidden on phones.
The venue and link chips sit under the text up to 1279px; from ≥1280px they stack in
their own 2-column cell on the title's row, so the text keeps its measure and the row
loses a line. Year groups and the filter sit on the rail (§5) from ≥1024px.
Authors who are on the Team page link to their card (`/team#<file-name>`) in the same
color, underlined only on hover. The paper count, year range and the Google Scholar
link share the page header's meta line. The venue chip is mono on `fog`, no border; `Paper`, `PDF` (or `Website`
when `url` is not a PDF), `arXiv` and `Video` chips have a `line` border that turns `ink-700` on hover. `Video` opens a
16:9 embed under the row. A year filter row sits above the list; its active year is
the page's one crimson element. The filter is kept in the URL (`?year=2026`), so Back
restores it and a filtered list can be shared; a `#paper` link to a paper from another
year clears it. On phones the chips stay on one row that scrolls sideways.

**Generated cover.** A paper without a figure gets a cover drawn in code
(`src/components/publications/paper-cover.tsx`): seven to eleven curves, like a bundle
of demonstration trajectories, in `slate-400` with one in `ink-900`, on `fog`. The
curves are seeded from the file name, so each paper's cover is distinct and stable.
The short name before the title's colon sits top-left in the Title face (when it is
24 characters or fewer); the venue and year sit bottom-left in mono.

### Research area
The page header splits 7/5: the lab's statement on the left, and on the right the
four areas as rule-separated links to their sections (the same list as on Home), so
the lead never sits beside an empty half-page.

One section per file in `content/research/`, separated by `line` rules: a Headline
`h2`, one to three paragraphs of body copy drawn from the lab's own papers, the area's
method diagram, and the area's newest four papers as rule-separated rows (title in
`ink-900` medium body size, year and venue in mono). When there are more, a
`Show N more` control under the list opens the rest in place (a native `<details>`,
so it works without JavaScript). Each row is a plain link to `/publications#<slug>`,
so the paper's highlight shows. No eyebrow, no numbers, no cards. Every area has the
same vertical rhythm: `3rem` / `4rem` ≥768px top and bottom.

The diagram is the area's anchor. It is the method overview or teaser figure of one
of the lab's papers (never a results plot), stored at ≥1600px wide where the source
allows in `public/images/research/<area>.jpg`, and shown large enough that its labels
read. The layout follows from its shape, so nobody sets it:
- **Landscape diagram** (at least 1.2 times wider than tall; all four current areas):
  text in 7 columns with the papers in 5 beside it from ≥1024px, the diagram across
  the full container below both. Below 1024px the order is text, diagram, papers; on
  phones the diagram runs edge to edge.
- **Portrait diagram**: text in 5 columns, the diagram in 7 beside it with the papers
  under the diagram, from ≥1024px.
- **No diagram**: text in 7 columns, papers in 5 beside it from ≥768px.

Diagrams sit on white in a `line`-bordered frame. The caption is the paper's own
figure caption, lightly shortened, then "From" the paper (linked) with its venue and
year in mono.

### Robot tiles
Square tiles, `line` border, white ground, product photo `object-contain` with
`mix-blend-multiply` so white backgrounds disappear; the model name on `fog` when there
is no photo. Below: name in `ink-900` medium, then maker and use in body small
`slate-600` — the use is a phrase, not data, so it is not mono. They sit on Team under "Robot members",
directly after "Human members" (the PI, then the member cards) and before "Join or contact the lab" and Alumni: two across, three at ≥640px, four at ≥1024px, six at ≥1280px, with the same gaps as the
member cards. They appear nowhere else.

### Team page
Sections in order: "Human members" (the PI's compact row: a `4:5` portrait, `8rem` wide
or `11rem` at ≥640px, vertically centered beside her name, title and links; then the member cards two
across, three at ≥640px, six at ≥1280px), "Robot members", "Join or contact the lab"
(the text, then the "Email the lab" button with the address beside it as selectable
text; from ≥1024px the address and button sit at the right, level with the note's last
line), and "Alumni" (a full-width heading over a two-column list from ≥768px). The page
header has no rule under it. Every person has an anchor, `/team#<file-name>`. Profile
links are one row of small icons, borderless until hover.

### Gallery
Grouped by event, newest first. Each group opens with a heading row: the event
name in the Title face, then its date in mono (`Oct 2023`, or `2018` when only
the year is known), over a `line` rule. No eyebrow, no card, no captions. From ≥640px
the photos run as **justified rows** (`src/components/gallery/rows.ts`): every photo in a
row has the same height at its real proportions, and the row fills the container, so
there are no empty cells and no ragged column bottoms. Groups of up to three photos stay
whole and share a row with their neighbours (each heading spans its own photos, the
rules level across the row); a larger group fills rows of its own, split into balanced
rows so none ends on a lone oversized photo. A row aims at a ratio sum of 3.6 (about
three landscape photos, ~330px tall at full width); a row too short to fill without
becoming too tall stops at its natural width, left-aligned. On phones photos run two
across at 4:3 with a group's odd last photo full width. `10px` radius. The first group
of each year carries a `#year` anchor (there is no year link row). Hover zooms the photo
3% inside its frame (off under reduced motion). A photo opens a full-screen viewer on `ink-950`: counter
top-left in mono followed by the photo's event and date, small, close top-right, previous/next buttons at ≥640px, arrow keys,
Home/End, swipe on touch, and a thumbnail strip with the current one ringed in white.
Previous/next run across the whole gallery in page order, through group boundaries.
The URL hash follows the open photo, so `/gallery#<slug>` opens straight to it.

### Motion
- `lenis` smooth scroll, disabled outright under `prefers-reduced-motion` (it hijacks
  native scrolling, so CSS alone cannot honour the preference).
- One reveal primitive: fade + 12px rise, 500ms, `[0.16, 1, 0.3, 1]`, fired once by an
  IntersectionObserver at 15% visibility, applied to section blocks — never to
  individual cards in a stagger cascade, never to text lines.
- **The reveal must never hide content in the server-rendered HTML.** The hidden state
  is scoped to `html.js`, set by an inline script before first paint, so a visitor
  without JavaScript gets the whole page. A JS-animation library whose `initial` state
  is serialised into the markup (Motion's `whileInView`) fails this and is not used.
- Everything neutralizes under `prefers-reduced-motion: reduce`.
- No parallax, no counters that tick up, no auto-playing carousels.

## 7. Peer-lab standards (measured 2026-09-26)

Forty peer sites were surveyed: seven loaded in a real browser with their computed
styles extracted, and a further thirty-three fetched and read across four groups —
manipulation and imitation-learning labs, assistive and HRI labs, institute-scale
centers, and industry research sites. Thirty-eight were reachable; Columbia ROAM
(Cloudflare) and Princeton PAL (dead DNS) were not, and are excluded rather than
guessed at. The rules below are what the evidence supports, not what is fashionable.

### What every group agreed on

**No marketing furniture.** Across the nine manipulation labs surveyed: zero stat
counters, zero testimonials, zero newsletter signups, zero CTA buttons in navigation,
zero contact forms. The same holds for the assistive labs. A bordered "Contact" pill in
the nav is therefore out — Contact is a plain link like any other.

**People and Publications are the only universal destinations** (9/9 manipulation labs,
9/10 assistive labs). Publications is its own page, never buried inside Research.

**Alumni are listed with where they went** — level, then position: "Doctor of Philosophy, now Engineer at Zoox". This is
the single strongest recurring credibility signal in the whole survey, and it is cheap.

**Opening statements are short and flatly declarative** — one to three sentences, under
~60 words, never a question, slogan, or imperative. Voice splits evenly between "we"
and the lab as third-person entity; either is fine, but it must hold across the site.

**No grant numbers or award amounts anywhere.** The lab's work is shown through its papers and robots.

### What the assistive labs do that the manipulation labs do not

This is the group CARL actually belongs to, and its conventions differ:

- **Lead with the population, not the robot.** Cornell EmPRISE, GT RAIL, CMU RCHI, and
  USC Interaction Lab all name the beneficiary — people with mobility limitations, older
  adults, caregiver burden — in the first sentence, and the method second.
- **Name caregivers as a distinct party**, not folded into "the user".
- **Show the robot in a real setting**, not on a bench: a named collaborator in his own
  home, a stated in-home deployment date.
- **Cross-list clinical collaborators as lab people.** Northwestern's argallab lists
  occupational therapists under Staff; EmPRISE keeps a standing "OT Collaborator" role.
  CARL's occupational-therapy, nursing, and kinesiology collaborators belong on the Team
  page as structure, not as a footnote.
- **A stale news feed reads as a fading lab** — several surveyed feeds stop in 2021–2023
  and the effect is worse than having none. CARL's Home "News" section shows the seven
  newest items from `content/news/` (every item stays on `/news`) and is hidden entirely
  when there are none; it only stays credible if the lab keeps adding items.

### The original seven, with computed styles

**Ground and color.** Every one renders on white or a warm off-white. None uses a
colored band per page. Accent color appears a handful of times *sitewide*, not per
section: Stanford REAL puts Cardinal red on exactly two words of its hero sentence;
TRI's red appears four times across a whole page; Berkeley RAIL and MIT use no accent
at all. This is the strongest external confirmation of the One Crimson Rule in §2.

**Type.** Academic labs run one face at normal sizes and let the content be the
interest (RAIL: system UI at 16px; IRIS: Poppins throughout). The two most designed
sites go the other way and commit hard: REAL sets a four-line 48px+ bold headline with
nothing else on screen; Physical Intelligence sets its *entire body copy* in monospace.
The failure mode is the middle — several decorative faces at several sizes.

**Hero.** Three patterns, all legitimate, none of them a stat row or a feature grid:
one real robot photographed on white (UW), one product render with the headline beside
it (REAL), or no image at all and a dated list of work (Physical Intelligence). CARL
takes the first: the real team-with-Spot photograph, big, no gradient scrim.

**The dated timeline.** Physical Intelligence's homepage *is* a reverse-chronological
list of dated research entries — a vertical rule, a dot per entry, title left, date
right in mono. It reads more credible than any hero copy could, because it shows output
over time. CARL's Home page uses a plainer form of it for News: rule-separated rows,
the month and year (or the year alone) in mono on the left, one sentence on the right, linked to the paper
on Publications when there is one. No cards, no icons, no dots. The Home list is flat
(the seven newest); `/news` groups every item under a mono year heading in the
Publications style, with the month alone in the date cell (blank for an item dated by
year only). The date column is `6.5rem`, the sentence at most `68ch`.

**Information architecture.** Publications is a top-level nav item on every academic
site surveyed (IRIS, UW, RAIL, MIT) — never buried inside a Research page. Labs also
routinely expose: a robots/platforms section (UW's "Meet Our Robots"), press coverage,
videos, and an explicit join/openings link. CARL's nav is therefore:

`Research · Publications · News · Team · Gallery · Contact`, all plain links (see §6).
Contact goes to `/team#join`, where the lab email is shown and linked.

Platforms get one real section, "Robot members" on Team (a photo tile per named robot is
an asset, not a tag cloud), and are not repeated elsewhere. Press and Videos are deferred until
there is content for them — an empty section is worse than a missing one.

**Container width.** Measured: RAIL 1140px, REAL ~900px content column, IRIS 1120px,
Physical Intelligence ~620px text column. All narrower than the 1440px full-bleed
template look. CARL's 1280px container keeps text to a 68ch measure, and fills the rest
of the width with a second column (photo, rail, metadata) rather than leaving it
empty; text never runs the full container width.

## 8. Do's and Don'ts

**Do**
- Keep the page white. The footer is the only dark surface; a page that wants a dark band wants attention it has not earned.
- Spend crimson once, on the thing you most want remembered.
- Set real metadata in mono; set everything else in the display or body face.
- Give each page one H1, one signature moment, and no more than two grid repetitions.
- Pair every claim with a number, a venue, or a platform in the same block.
- Let photographs be big and real; crop them to the grid.

**Don't**
- Don't put an uppercase eyebrow above a heading.
- Don't number sections `01/02/03` unless the steps are genuinely sequential.
- Don't give every page a navy header band.
- Don't color-code venues, tags, or categories for decoration.
- Don't lift, scale, or shadow a card on hover.
- Don't use gradient text, glassmorphism, or a scrim over a photo that does not need one.
- Don't repeat the same four-card grid in three consecutive sections.
- Don't let a stat row of big numbers stand in for evidence.
