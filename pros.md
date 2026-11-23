# pros.html — Build Instructions

Source: Aprigrah — file key `bLoJlP3JUyMbT2c7XbCAgo`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built**

---

## Navigation

← from: `index.html`
→ to: `index.html` (home button and back button)

Frames 197:2570, 197:4714, 197:4827, 197:4940, 197:5053, 197:5166, 197:5279 are 7 states of ONE page = slides 1..7 of a horizontal Swiper.

---

## 0. Assets

### 0.1 — Images

| File | Layer / use | Natural px |
|---|---|---|
| `4/1.jpg` .. `4/7.jpg` | slide photos (cropped to the photo window ratio) | see folder |
| arrow.png (shared) | Polygon, rotated by CSS (right = 0deg, left = 180deg) | 130x172 |
| carousel-text-spacer.png | gives the text swiper its height | 1061x192 |
| carousel-photo-spacer-pros.png | gives the photo swiper its height | 1920x570 |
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
    ├── title bar: .title-bar-glass, .title-bar-tile (P), .title-bar-text
    ├── .swiper.photo-swiper        slides = .photo-card > .photo-window > img
    ├── .carousel-arrow.btn-prev / .btn-next
    └── .text-card > .swiper.copy-swiper   (fade)

Content extent: y 26.57 .. 1053.44 -> spacer 1920x1027. Vertical % measured from y=26.57.
```

---

## 3. Frame 197:2570 Guidelines — slide 1

  3- read frame 197:2570 from figma mcp local server https://www.figma.com/design/bLoJlP3JUyMbT2c7XbCAgo/Aprigrah?node-id=197-2570
     for image reference use @assets/images/4/

    3.1- title bar — glass `title-box.png` left `26.7635%`, top `2.6037%`, width `45.4333%`; tile 123.907px, radius 19px, letter `P` Red Rose 128px `#7e53a4`, left `28.2474%`, top `4.0458%`; text Red Rose 64px / 79.94px, centred on x=1015.15px, top `6.3145%`
    3.2- photo card — 723.325px x 490.096px, radius 58px, shadow 8px 8px 16.8px rgba(0,0,0,.25); photo window radius 54px, padding (7.35, 6.72, 7.17, 6.72) px (top, right, bottom, left); container top `20.3544%` (card top minus 40px of shadow room)
    3.3- arrows — `arrow.png`; next at left `72.5915%`, top `42.0088%`; previous at left `23.3858%`, top `42.0088%` rotated 180deg; width `3.3984%`; disabled = opacity 0.5
    3.4- text card — outer 1070.7px, border 4px white, radius 24px, left `22.1531%`, top `75.6991%`; inner window 1061x192px, radius 13px; text Red Rose 40px centred, vertically centred

    3.5- slider instructions
      3.5.1- first slide → slide 1; next arrow → next slide; previous arrow → previous slide; 600ms
      3.5.2- first slide: previous arrow disabled; last slide: next arrow disabled
      3.5.3- the text strip follows the photo strip
      3.5.4- The previous and next cards peek in at the sides inside the frame (slide pitch 1023.33px = 723.325px card + 300px gap). Swiper uses slidesPerView auto, centeredSlides and a percentage spaceBetween; the stage clips them at the page edge.

---

## 4. Slides

    1. frame 197:2570 → slide 1 `4/1.jpg` — Save time and energy (Managing lesser things)
    2. frame 197:4714 → slide 2 `4/2.jpg` — Save money (buying lesser things)
    3. frame 197:4827 → slide 3 `4/3.jpg` — More generosity (Minimalism provides us Extra money to help someone)
    4. frame 197:4940 → slide 4 `4/4.jpg` — More freedom (No worry for unwanted possession)
    5. frame 197:5053 → slide 5 `4/5.jpg` — More contentment (lesser possessions & lesser comparison means peaceful life)
    6. frame 197:5166 → slide 6 `4/6.jpg` — Less stress and distraction (Lesser things to manage)
    7. frame 197:5279 → slide 7 `4/7.jpg` — Helps to enjoy life better (ex Jain Sadhu and Sadhviji Bhagwant)

---

## 5. Open questions

1. Off-canvas parked layers (extra cards at x 1878, start-state copies) are not built.
2. Hindi and Gujarati copy for every text node (English placeholder in the spans).
