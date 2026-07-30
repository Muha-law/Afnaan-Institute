# AFNAAN Institute — landing page

Static build of `AFNAAN Institute.dc.html` from the "Flyer design adjustment" Claude Design
project. No framework, no build step — open `index.html` in a browser.

```
index.html    markup, all content inlined (the design file's sc-for / sc-if loops expanded)
styles.css    §1 palette · §2 semantic tokens (light + dark) · §3+ the page
app.js        theme switch, scroll reveal, mobile menu, FAQ accordion, story-layout switch
images/       photography + QR code
```

## Colour

The palette is **sampled from the "MEMORIZE THE QURAN" flyer**, so the site and the flyer
are the same object. Values came from a pixel histogram of the artwork, not from eyeballing:

| Sampled | Hex | Where in the flyer |
| --- | --- | --- |
| The orange | `#fca313` | the "QURAN" fill and the left accent bar — measurably identical |
| Field maroon | `#5e1404` | the ground; 28% of every pixel |
| Vignette | `#2e0c03` | where the ground deepens at the edges |
| Raised maroon | `#732707` | where the arabesque catches the light |
| White | `#ffffff` | headline and body, ~10% |

`styles.css` §1 names those as the six brand colours and derives a ramp from each:

| | | Ramp |
| --- | --- | --- |
| `--rust-deep` | `#2e0c03` deep warm brown | `--rust-100 … --rust-900` |
| `--rust-field` | `#5e1404` rich coffee brown | ↑ same ramp |
| `--orange-burnt` | `#9c4324` burnt orange | ↑ same ramp (`--rust-500`) |
| `--orange-bright` | `#fca313` golden amber | `--amber-100 … --amber-900` |
| `--gold-soft` | `#fdbf57` soft gold | ↑ same ramp |
| `--offwhite-warm` | `#fbf6ef` warm off-white | `--warm-100 … --warm-900` |

§2 turns those into **semantic** tokens — `--bg`, `--text`, `--accent` (marks) vs
`--accent-ink` (text), `--deep` / `--on-deep-*` for the flyer-coloured feature sections.
Components only ever reference the semantic names, which is what lets the theme flip be ~12
redefinitions instead of a second stylesheet.

Two deliberate deviations from the flyer, both for contrast:

- The flyer's `#fca313` sits at roughly **2:1** on warm off-white — fine on a poster,
  unreadable as body text. So in the light theme, text steps down the ramp to
  `--amber-700` while marks (hairlines, dots, numerals) keep more of the brand chroma. On
  the dark maroon ground the full-chroma orange clears 7:1, so there it carries text too.
- The flyer sets white on orange for "SISTERS ONLY" (~2:1). The filled CTA here keeps the
  orange field but takes deep rust text instead.

## Dark theme

Dark is the *faithful* theme — the flyer is a rust ground carrying one orange and white, so
the light theme is its inversion rather than the other way round. Dark runs a three-step
rust ladder: `#2e0c03` page → `#3f1004` tinted bands → `#5e1404` feature sections.

The header has a sun/moon toggle. It defaults to the visitor's OS preference, and their
explicit choice is remembered in `localStorage` (`afnaan.theme`); once they choose, the page
stops following the OS. A small synchronous script in `<head>` resolves the theme onto
`<html data-theme>` before first paint, so a dark visitor never sees a white flash.

Two things deliberately do **not** flip: the deep feature sections are the flyer's field
maroon in *both* themes, so the brand block reads the same either way; and the QR keeps a
white plate (`--qr-plate`) so it stays scannable. Those sections also carry `.deep-ground`,
a faint tiled motif standing in for the flyer's arabesque.

## What changed from the design file

The `.dc.html` source relies on the Claude Design runtime (`<x-dc>`, `sc-for`, `sc-if`,
`{{ }}` bindings, `style-hover`, `<image-slot>`). Those are runtime-only, so here:

- loops and conditionals are expanded to plain markup, driven by the same data;
- `style-hover` attributes became real CSS `:hover` rules;
- `<image-slot>` placeholders became `<img>` tags with the photography below;
- the tokens are the palette above rather than the `_ds/classical-…/styles.css` neutrals.

Additions the design file did not cover, needed for a shippable page: the dark theme,
responsive breakpoints (1100 / 900 / 620px), a mobile menu, `prefers-reduced-motion`
handling, ARIA state on the accordion, menu and toggles, and social/meta tags.

The floating **Story layout — Verse first / Side by side** switch is kept from the design
file (it was labelled "A · Dark / B · Light" there, which read like a theme switch); both
story layouts are built. Once one is chosen for good, delete the `.variant-switch` block in
`index.html`, the unwanted `.story-variant` panel, and the `storyVariant` IIFE in `app.js`.
The choice is remembered in `localStorage`.

## Photography

Both photographs are free stock from **Pexels** ([licence](https://www.pexels.com/license/) —
free for commercial use, no attribution required), downloaded locally so the page works
offline.

| File | Slot in the design file | Source |
| --- | --- | --- |
| `images/hero-quran-window.jpg` | `#hero-photo` — "a sister reading from an open Mushaf, natural window light, vertical crop" | [pexels.com/photo/16848960](https://www.pexels.com/photo/woman-in-a-hijab-reading-koran-16848960/) |
| `images/story-calligraphy.jpg` | `#story-photo` — "a quiet detail photograph — Islamic architecture, calligraphy, or branches in natural light" | [pexels.com/photo/35232582](https://www.pexels.com/photo/sunlit-arched-mosque-windows-with-arabic-calligraphy-35232582/) |

`images/qr-whatsapp.png` is the project's own QR code, carried over unchanged. It encodes
the WhatsApp link `https://wa.me/2348065056178`.

To swap a photo, drop a replacement into `images/` and update the `src` and `alt`. Both are
tall crops — roughly 2:3 — and get the design system's `.plate` treatment
(`sepia(0.22) saturate(0.82) contrast(1.05)` inside a mount board), so an untreated,
warm-toned photograph will sit correctly.

## Still placeholder

The three testimonials are the design file's placeholder quotes, and the section carries a
visible "to be replaced with real quotes" label. Swap in real ones and remove the
`.voices__note` span.
