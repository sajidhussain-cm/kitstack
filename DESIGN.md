---
name: Stackloria
version: 1
description: "Editorial Light — the Stackloria design identity. An independent magazine for AI tools, set like a broadsheet: warm ink on white, one crimson accent, serif display type."
colors:
  primary: "#C8102E"
  ink: "#16130E"
  ink-deep: "#100D09"
  ink-soft: "#3E382E"
  muted: "#5A5344"
  accent-dark: "#9E0C24"
  accent-soft: "#F7E3E6"
  accent-tint: "#FDF1F2"
  line: "#E3DCCB"
  line-dark: "#CFC6B2"
  background: "#FFFFFF"
  paper-cream: "#FAF6EF"
  footer-ink: "#CFC8B8"
typography:
  display:
    fontFamily: "Fraunces, Georgia, 'Times New Roman', serif"
    fontWeight: 800
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    lineHeight: 1.55
  article:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: 17.5px
    lineHeight: 1.72
  wordmark:
    fontFamily: "'Bricolage Grotesque', Inter, sans-serif"
    fontWeight: 800
spacing:
  container: 1260px
  section-top: 46px
  card-gap: 26px
rounded:
  card: 16px
  hero-media: 20px
  chip: 999px
  button: 999px
components:
  header:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    padding: "0 24px"
  chip-review:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    typography: "{typography.body}"
    rounded: "{rounded.chip}"
    padding: "6px 13px"
  button-subscribe:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    typography: "{typography.body}"
    rounded: "{rounded.button}"
    padding: "11px 22px"
  card:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px 19px"
  article-column:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.article}"
    width: 720px
  verdict-box:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent-dark}"
    rounded: "{rounded.card}"
    padding: "22px 24px"
  footer:
    backgroundColor: "{colors.ink-deep}"
    textColor: "{colors.footer-ink}"
    padding: "52px 0 38px"
  ticker:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-cream}"
    padding: "0 24px"
  meta-text:
    textColor: "{colors.muted}"
    typography: "{typography.body}"
  category-icon:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-dark}"
    rounded: 11px
    size: 40px
  hairline:
    backgroundColor: "{colors.line}"
    height: 1px
  hairline-strong:
    backgroundColor: "{colors.line-dark}"
    height: 1px
---

# Stackloria — Editorial Light

Stackloria reads like a magazine that happens to be a website: a broadsheet's
confidence — big serif headlines, rules and columns, one confident accent —
with none of the clutter of a news portal. Every choice below exists to make
the writing feel *edited*: selected, weighed and set by a person.

## Principles

1. **Ink on white.** The page is white (`#FFFFFF`) and the text is a warm,
   brown-black ink (`#16130E`). Warmth comes from the ink and the hairline
   colour (`#E3DCCB`), never from a cream page background.
2. **One accent, spent carefully.** Crimson (`#C8102E`) is the only loud
   colour: the wordmark tail, the bulb, kickers, scores, links in prose,
   the subscribe button. If everything is crimson, nothing is.
3. **Serif display, sans body.** Fraunces carries headlines and numbers;
   Inter carries everything else. The wordmark alone uses Bricolage
   Grotesque, set tight and heavy.
4. **Photographs are real and large.** Article heroes run wide (1060px)
   and homepage cards lead with the photo, not an icon. No stock
   illustrations, no gradient placeholders.
5. **Ratings are typography.** Scores are set as big Fraunces numerals
   with tabular figures — never as badges, rings or progress donuts.

## The wordmark

"Stack" in ink, "loria" in crimson, followed by the solid crimson bulb
mark. The bulb is never boxed, outlined or recoloured, and it always sits
after the wordmark — in the header, the footer and the admin login alike.

## Surfaces

- **Homepage** persuades: a full-width photo hero under a near-white veil,
  the tools search set into it as a pill, floating real tool logos on the
  right, then articles before tools — Latest, Featured tools, Trending,
  Categories, newsletter.
- **Article pages** are for reading: a 720px column, a standfirst, a drop
  cap, pull-quotes, an honest verdict box, and the author named at the end.
  Nothing competes with the column.
- **The tools directory** is a working surface: search first, chips and
  pricing filters, dense cards with the rating set in type.
- **The admin panel** is deliberately *not* this design: it runs its own
  ink sidebar system so the working tool never feels like the magazine.

## Do / Don't

- Do keep backgrounds white and let ink, crimson and photography carry
  the page. Don't introduce a second accent colour or a gradient.
- Do set headlines in Fraunces with tight tracking and balanced wrap.
  Don't use the logo font for headlines.
- Do give interactive elements a visible crimson focus ring. Don't rely
  on hover alone — most readers are on touch or keyboard.
- Do respect `prefers-reduced-motion`: the hero tiles rest, hovers stop
  lifting. Don't animate anything the reader didn't ask for.
