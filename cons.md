# cons.html — Build Instructions

Source: Aprigrah — file key `bLoJlP3JUyMbT2c7XbCAgo`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built**

---

## Navigation

← from: `index.html`
→ to: `index.html` (home button and back button)

Frames 197:2474, 197:5391, 197:5479 are 3 states of ONE page = slides 1..3 of a horizontal Swiper.

---

## 0. Assets

### 0.1 — Images

| File | Layer / use | Natural px |
|---|---|---|
| `3/1.jpg` .. `3/3.jpg` | slide photos (cropped to the photo window ratio) | see folder |
| arrow.png (shared) | Polygon, rotated by CSS (right = 0deg, left = 180deg) | 130x172 |
| carousel-text-spacer.png | gives the text swiper its height | 1061x192 |
| carousel-photo-spacer-cons.png | gives the photo swiper its height | 1906x570 |
| title-box.png, home.png, back-button.png, bg.png, noise.png, rings.png, dots.png, plus.png, stage-spacer.png | shared | |

Missing: none.

### 0.2 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Red Rose | title bar, slide text | RedRose-Variable.ttf |

---

## 1. Palette

```
--white:   #ffffff   cards, borders
--black:   #000000   text
--purple:  #7e53a4   title tile letter
```

---

## 2. Structure

```
.main-container
└── .stage
    ├── img.stage-spacer            1920x1027
    ├── decoration (same as define: grain, rings, dots, plus, frame border)
    ├── a.home-button, a.back-button
    ├── title bar: .title-bar-glass, .title-bar-tile (C), .title-bar-text
    ├── .swiper.photo-swiper        slides = .photo-card > .photo-window > img
    ├── .carousel-arrow.btn-prev / .btn-next
    └── .text-card > .swiper.copy-swiper   (fade)

Content extent: y 26.57 .. 1053.44 -> spacer 1920x1027. Vertical % measured from y=26.57.
```

---

## 3. Frame 197:2474 Guidelines — slide 1

  3- read frame 197:2474 from figma mcp local server https://www.figma.com/design/bLoJlP3JUyMbT2c7XbCAgo/Aprigrah?node-id=197-2474
     for image reference use @assets/images/3/

    3.1- title bar — glass `title-box.png` left `26.7635%`, top `2.5063%`, width `45.4333%`; tile 123.907px, radius 19px, letter `C` Red Rose 128px `#7e53a4`, left `28.2474%`, top `3.9484%`; text Red Rose 64px / 79.94px, centred on x=1015.15px, top `2.9903%`
    3.2- photo card — 490.096px x 490.096px, radius 58px, shadow 8px 8px 16.8px rgba(0,0,0,.25); photo window radius 51px, padding (9.62, 9.62, 9.62, 9.62) px (top, right, bottom, left); container top `19.4382%` (card top minus 40px of shadow room)
    3.3- arrows — `arrow.png`; next at left `72.5915%`, top `42.0088%`; previous at left `23.3858%`, top `42.0088%` rotated 180deg; width `3.3984%`; disabled = opacity 0.5
    3.4- text card — outer 1070.7px, border 4px white, radius 24px, left `22.1531%`, top `75.6991%`; inner window 1061x192px, radius 13px; text Red Rose 40px centred, vertically centred

    3.5- slider instructions
      3.5.1- first slide → slide 1; next arrow → next slide; previous arrow → previous slide; 600ms
      3.5.2- first slide: previous arrow disabled; last slide: next arrow disabled
      3.5.3- the text strip follows the photo strip
      3.5.4- Only one card is visible. The other cards are parked far to the side (spaceBetween 100% of the container).

---

## 4. Slides

    1. frame 197:2474 → slide 1 `3/1.jpg` — Desire makes us miserable as the more we have, the more we want & the more we have, the more we are afraid of losing it
    2. frame 197:5391 → slide 2 `3/2.jpg` — Materialism is an illusion. The stuff we own ends up owning us
    3. frame 197:5479 → slide 3 `3/3.jpg` — Desire for new material things makes us Overlook the things we HAVE

---

## 5. Open questions

1. Off-canvas parked layers (extra cards at x 1878, start-state copies) are not built.
2. Hindi and Gujarati copy for every text node (English placeholder in the spans).
