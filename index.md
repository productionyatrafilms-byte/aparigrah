# index.html — Build Instructions

Source: Aprigrah — file key `bLoJlP3JUyMbT2c7XbCAgo`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built**

---

## Navigation

← from: none (landing page)
→ to: `define.html` (card A). Cards N, C, P, W, E have no frames yet.

Frame 197:1957 and frame 197:2033 are two states of ONE page. 197:1957 is the
start state (gradient only, title and cards parked below the bottom edge);
197:2033 is the end state. The build plays 1957 -> 2033 as a load animation.

---

## 0. Assets

### 0.1 — Images

| File | Layer / use | Natural px |
|---|---|---|
| bg.png | BACKGROUND rectangle (page-bg) | 1920x1080 |
| noise.png | OBJECTS grain, soft-light 56% | 1600x884 |
| rings.png | Clip path group circles | 1903x1301 |
| dots.png | dots groups | 436x72 |
| plus.png | plus groups | 134x134 |
| slide-image-spacer.png | square spacer inside each card | 100x100 |
| stage-spacer.png | content-extent spacer | 1920x1027 |

Missing: none. The home button is in the Figma code but NOT in the 1957/2033
screenshots, so it is not built on the index page.

### 0.2 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Red Rose | title, card letters | RedRose-Variable.ttf |
| Afacad Flux | card captions, card numbers | AfacadFlux-Variable.ttf |

---

## 1. Palette

```
--white:   #ffffff   card fill, frame border
--black:   #000000   all text
--ink:     #0a0b0f   dots, plus
```

---

## 2. Structure

```
.main-container
└── .stage
    ├── img.stage-spacer        transparent 1920x1027
    ├── .stage-grain            soft-light noise
    ├── .rings-left/.rings-right
    ├── .dots-top/.dots-bottom
    ├── .plus-top/.plus-bottom
    ├── .stage-frame            white 4px rounded border (top:0 / bottom:0)
    ├── .title-aparigraha
    └── .letter-card-e .. .letter-card-a   DOM order = z-order, A on top

Content extent: y 29.22 .. 1056.09 of the frame -> spacer 1920x1027
All vertical % below are measured from y=29.22, not the frame's 0.
```

---

## 3. Frame 197:2033 Guidelines — end state

  3- read frame 197:2033 from figma mcp local server https://www.figma.com/design/bLoJlP3JUyMbT2c7XbCAgo/Aprigrah?node-id=197-2033
     for image reference use @assets/images/

    3.1- Title "Aparigraha"
      3.1.1- font Red Rose `10.4167vw` (200px), line-height `13.0104vw`, color `#000000`
      3.1.2- centred on x=946.17px, top `10.7137%` (139.25px)

    3.2- Frame border — left `1.6057%`, top 0, bottom 0, width `96.8601%`, border `0.2083vw` white, radius `1.875vw`

    3.3- Decoration — rings, dots, plus, grain exactly as in `index.css`

    3.4- Cards (349px square, radius 30px, shadow 7px 10px 7.8px rgba(0,0,0,.13))
      3.4.1- card `A` — centre (318.42px, 620.72px), rotate -15deg, left `7.4958%`, top `40.6037%`, width `18.1771%` (349px) — links to define.html
      3.4.2- card `N` — centre (583.32px, 621.34px), rotate -14deg, left `21.2927%`, top `40.6641%`, width `18.1771%` (349px) — no target page yet
      3.4.3- card `C` — centre (842.57px, 622.59px), rotate -12deg, left `34.7953%`, top `40.7858%`, width `18.1771%` (349px) — no target page yet
      3.4.4- card `P` — centre (1098.2px, 621.18px), rotate -12deg, left `48.1094%`, top `40.6485%`, width `18.1771%` (349px) — no target page yet
      3.4.5- card `W` — centre (1353.83px, 619.77px), rotate -12deg, left `61.4234%`, top `40.5112%`, width `18.1771%` (349px) — no target page yet
      3.4.6- card `E` — centre (1609.45px, 620.72px), rotate -12deg, left `74.7370%`, top `40.6037%`, width `18.1771%` (349px) — no target page yet
      3.4.a- letter Red Rose 200px, top 14.03%; caption Afacad Flux 36px centred, top 66.18%, left/right 1.45%; number Afacad Flux 36px, top 8.5%, left 78.23%, right 3.71%

    3.5- on click of card A → `define.html`

---

## 4. Frame 197:1957 Guidelines — start state

    4.1- Same background and decoration, no title, no cards visible.
    4.2- Title sits 1187px below its end position at scale 0.32 (64px / 200px).
    4.3- Cards are stacked at (788.88px, 1135.79px), unrotated, below the bottom edge.
    4.4- Animation: title rises + scales to 1, cards fly from the stack and rotate
         to their fan angle, staggered 0.09s right-to-left, 1.1s, ease-out.
         Figma carries no keyframe data (get_motion_context empty), so timing is chosen.

---

## 5. Open questions

1. Frame 197:2033 also contains parked off-canvas layers: a photo carousel
   ("gif box", 2-1 .. 2-8 images) at y 1251, a text box at x 2318, and
   Necessity / Clothes / Want labels at y 1109-1780. These belong to the
   Wants and Needs page and were NOT built. Provide frames before building.
2. Cards N, C, P, W, E have no destination frames.
3. Hindi and Gujarati copy for every text node.
