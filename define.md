# define.html — Build Instructions

Source: Aprigrah — file key `bLoJlP3JUyMbT2c7XbCAgo`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built**

---

## Navigation

← from: `index.html` (card A, "What is Aparigraha")
→ to: `index.html` (home button and back button)

Frames 197:2277, 197:5574, 197:5665, 197:5765, 197:5856, 197:5947 are six
states of ONE page = slides 1..6 of a vertical slider (image strip + text
strip move together).

---

## 0. Assets

### 0.1 — Images

| File | Layer / use | Natural px |
|---|---|---|
| bg.png | BACKGROUND rectangle (page-bg) | 1920x1080 |
| noise.png | OBJECTS grain | 1600x884 |
| rings.png, dots.png, plus.png | decoration | see index.md |
| home.png | home button | 88x80 |
| back-button.png | back button (Group) | 166x166 (2x of 83) |
| title-box.png | glass rectangle behind title | 1745x360 (2x of 872.32x180) |
| arrow.png | Polygon (rotated by CSS) | 130x172 (2x of 65.25x85.97) |
| 1/1.jpg .. 6.jpg | layers `1-1 1` .. `1-6 1` | 1150x1150 (source 2048x2048) |
| slide-image-spacer.png | gives image swiper its height | 100x100 |
| slide-text-spacer.png | gives text swiper its height | 918x414 |
| stage-spacer.png | content-extent spacer | 1920x1027 |

Missing: none.

### 0.2 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Red Rose | title bar, slide text | RedRose-Variable.ttf |

---

## 1. Palette

```
--white:   #ffffff   cards, borders
--black:   #000000   slide text
--purple:  #7e53a4   title tile letter
--ink:     #0a0b0f   dots, plus
```

---

## 2. Structure

```
.main-container
└── .stage
    ├── img.stage-spacer
    ├── decoration (grain, rings, dots, plus, frame border)
    ├── a.home-button, a.back-button
    ├── .title-bar-glass, .title-bar-tile, .title-bar-text
    ├── .image-card > .swiper.image-swiper
    ├── .text-card  > .swiper.text-swiper
    └── .slider-arrow.btn-next (up), .slider-arrow.btn-prev (down)

Content extent: y 26.57 .. 1053.44 of the frame -> spacer 1920x1027
All vertical % below are measured from y=26.57.
```

---

## 3. Frame 197:2277 Guidelines — slide 1

  3- read frame 197:2277 from figma mcp local server https://www.figma.com/design/bLoJlP3JUyMbT2c7XbCAgo/Aprigrah?node-id=197-2277
     for image reference use @assets/images/

    3.1- home button — `home.png`, width `4.5833%` (88px), left `3.1615%`, top `2.6222%`; click → index.html
    3.2- back button — `back-button.png`, width `4.3229%`, left `92.9948%`, top `89.4109%`; click → index.html
    3.3- title bar
      3.3.1- glass `title-box.png` width `45.4333%`, left `26.9323%`, top `1.8812%`
      3.3.2- white tile 123.907px wide, radius 19px, shadow 0 0 10.2px rgba(0,0,0,.25), letter "A" Red Rose 128px `#7e53a4`, left `28.4161%`, top `3.3242%`
      3.3.3- "What is Aparigraha" Red Rose 70px `#000`, centred on x=1019.29px, top `5.2512%`
    3.4- image card — white, 598.49px, radius 89px, shadow 8px 8px 16.8px rgba(0,0,0,.25), padding 11.745px, left `7.6510%`, top `27.0536%`; inner photo window 575px, radius 82px
    3.5- text card — 926.445px, border 4px white, radius 24px, same shadow, left `43.8312%`, top `35.6144%`; inner window 918x414, radius 13px; text Red Rose 60px / 75px, black, vertically centred, left offset 20.96px, width 875.289px
    3.6- arrows — `arrow.png` rotated: up (-90deg) = next at left `93.6063%` top `47.6777%`; down (+90deg) = previous at left `93.6063%` top `56.1490%`; width `3.3984%`; disabled = opacity 0.5

    3.7- slider instructions
      3.7.1- first slide → image `1/1.jpg`, text "Aparigraha means minimising the desire for accumulation of possessions"
      3.7.2- down arrow → next slide, up arrow → previous slide; vertical, 600ms
      3.7.3- slide 1: up arrow disabled; slide 6: down arrow disabled (the arrows were swapped from Figma's order on request: down = next)

---

## 4. Frames 197:5574 .. 197:5947 — slides 2..6

    4.1- 197:5574 → slide 2 `1/2.jpg` "Aparigraha reduces the wants and meets the needs"
    4.2- 197:5665 → slide 3 `1/3.jpg` "Aparigraha means having no attachment towards our possessions"
    4.3- 197:5765 → slide 4 `1/4.jpg` "Modern world has adopted the principle of Aparigraha which is termed as “Minimalism”"
    4.4- 197:5856 → slide 5 `1/5.jpg` "Possessions of material things is external possession"
    4.5- 197:5947 → slide 6 `1/6.jpg` "Attachment to material things & people is internal possession"

---

## 5. Open questions

1. Parked off-canvas in 197:2277: the six letter cards at x -359 and the
   large "Aparigraha" title at y -555. They look like transition leftovers
   (cards leaving to the left). Not built.
2. Arrow direction is inferred from the disabled states (up = next).
   Confirm that is the intended behaviour.
3. Hindi and Gujarati copy for every text node.
