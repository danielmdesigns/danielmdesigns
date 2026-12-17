# danielmdesigns.com

Daniel Maldonado's portfolio. Plain static site: semantic HTML, one layered stylesheet, one small ES module. No framework, no build step, no dependencies. Upload the folder as-is.

This file is notes for Claude Code. It doesn't need to be uploaded, but it's harmless if it is.

## Ground rules from Daniel
- Change only what's asked. Don't redesign, broaden scope, or touch pages that weren't mentioned.
- Case studies stay short and told in paragraphs. No screenshot grids, no stat or metric rows.
- No em dashes in copy. No emoji.
- Text contrast at least 4.5:1 in both light and dark mode.

## Code standards (clean web standards)
- Semantic HTML5: `header`, `nav`, `main`, `article`, `section`, `figure`/`figcaption`, `picture`, `dl`, `time`. A `div` only where no element fits (grouping inside a `dl`, a flex row).
- No inline `style=""` and no inline event handlers. The only inline script is the theme boot in `<head>` (it must run before paint).
- Native first: `<button>` for actions, `aria-*` only where HTML can't say it.
- CSS lives in `assets/css/main.css`, ordered with `@layer reset, tokens, layout, components, utilities`. Use the tokens (`--color-*`, `--font-*`, `--measure`, `--gutter`, `--radius`, `--ease`), native nesting, logical properties (`margin-block-start`, `inline-size`), `:has()`, `clamp()`.
- JS lives in `assets/js/main.js`, loaded as `type="module"`. Vanilla ES2024+, one delegated click listener, no `innerHTML`, guard clauses, comments only for the "why".
- Resume in the nav opens `resume.pdf`. To update the resume, replace that file; links stay the same. LinkedIn lives in the footer.
- Every `<img>` has `width` and `height` (natural size) so nothing jumps while loading. The first image on a page loads eagerly with `fetchpriority="high"`; the rest use `loading="lazy"`.

## Pages
| File | Page |
|---|---|
| index.html | Home |
| about.html | About |
| one-platform.html | One Platform: Designing for Agentic AI (Boomi, 2026) |
| boomi.html | Redesigning How Developers Build Integrations (Boomi, 2024) |
| hOp-messenger.html | Designing Group Chat for Neighbors (hOp) |
| rs-mobile.html | Making Mobile Feel Like Rackspace |
| create-server.html | Spinning Up Servers From Your Phone (Rackspace) |
| rideshare.html | Designing a Rideshare App From the Driver's Seat |
| ecommission.html | From Signed Contract to Wire Transfer (eCommission) |
| count.html | Putting the Equals Button Where Your Thumb Is (Count) |
| symplist.html | Got the Tomatoes. What's Next? (Symplist) |
| waterloo.html | Guiding the Way With a Single Triangle (Waterloo Counseling Center) |
| 404.html | Not found page (root-relative paths so it works at any URL) |

boomi.html, hOp-messenger.html, rs-mobile.html and create-server.html keep the old site's URLs on purpose.

## Page anatomy
Every page shares the same header and footer markup; if you change one, change all twelve.

```
body#top
  a.skip-link
  div.progress            (case studies only: scroll progress bar)
  header.site-header      (nav + .theme-toggle + .monogram)
  main#main
    article.page          (case studies, About)
      header.page-head    (h1, p.meta, p.lede)
      figure > picture.media > img, figcaption
      section.prose       (h2 + paragraphs/lists)
      figure.pullquote > blockquote
      section.stat        (big number)
      dl.facts            (role, year, tools)
      section.related     (Other projects)
  footer.site-footer
```

Spacing between blocks: sections and figures have default top margins (`.prose` 96px, `figure` 56px). Override with the `mt-*` utilities.

## Behaviour
- Theme: `.theme-toggle` sets `data-theme="dark"` on `<html>` and saves `dm-theme` in localStorage. Colours swap through the tokens in `@layer tokens`.
- Home "Show more": `.more-toggle` reveals `[data-extra]` items in `#more-list`. Every project stays in the HTML.
- Back to top is a plain `#top` link; smooth scrolling comes from CSS and respects reduced motion.
- Motion: `.in` + `.delay-1`…`.delay-5` for entrance, `.reveal` and `.settle` for scroll-driven reveals (only in browsers that support `animation-timeline`). All motion turns off under `prefers-reduced-motion`.

## Open items
- No analytics yet.
- OhHey! (ohhey.design) link to be added later.
