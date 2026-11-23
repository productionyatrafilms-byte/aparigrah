# needs.html — Build Instructions

Source: Aprigrah — file key `bLoJlP3JUyMbT2c7XbCAgo`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built**

---

## Navigation

← from: `index.html` (card N, "Wants and Needs")
→ to: `index.html` (home button and back button)

Frames 197:6453, 6599, 6732, 6733, 6866, 6999, 7132, 7265 are eight states of
ONE page = slides 1..8 of a slider. Photo, centre label and the two captions
move together.

---

## 0. Assets

### 0.1 — Images

| File | Layer / use | Natural px |
|---|---|---|
| bg.png, noise.png, rings.png, dots.png, plus.png | background + decoration (shared) | see index.md |
| home.png, back-button.png, title-box.png, arrow.png | shared UI | see define.md |
| 2/1.jpg .. 2/8.jpg | layers `2-1 1` .. `2-8 1` (necessity half left, want half right) | 1024..1600 wide |
| needs-check.png, needs-cross.png | green check / red cross (Group, Group1) | 205x205 (2x of 102.74) |
| needs-divider.png | vertical glass divider (Rectangle 9, rotated 90deg in Figma, pre-rotated) | 115x1397 |
| needs-photo-spacer.png, needs-label-spacer.png, needs-caption-spacer.png | give each Swiper its height | transparent |
| stage-spacer.png | content-extent spacer | 1920x1027 |

Missing: none.

### 0.2 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Red Rose | title, pills, captions | RedRose-Variable.ttf |

---

## 1. Palette

```
--white:   #ffffff   pills, oval card, borders
--black:   #000000   all text
--purple:  #7e53a4   title tile letter
```

---

## 2. Structure

```
.main-container
└── .stage
    ├── img.stage-spacer
    ├── decoration (grain, rings, dots, plus, frame border)
    ├── .tag-pill-necessity, .tag-pill-want
    ├── .label-pill > .swiper.label-swiper
    ├── .oval-card  > .swiper.photo-swiper
    ├── .divider
    ├── a.home-button
    ├── img.icon-check, img.icon-cross
    ├── .caption-window > .swiper.caption-swiper
    ├── .slider-arrow.btn-prev (left), .slider-arrow.btn-next (right)
    ├── .title-bar-glass, .title-bar-tile, .title-bar-text
    └── a.back-button

Content extent: y 26.57 .. 1053.44 of the frame -> spacer 1920x1027
All vertical % below are measured from y=26.57.
```

---

## 3. Frame 197:6453 Guidelines — slide 1 (Clothes)

  3- read frame 197:6453 from figma mcp local server https://www.figma.com/design/bLoJlP3JUyMbT2c7XbCAgo/Aprigrah?node-id=197-6453
     for image reference use @assets/images/

    3.1- tag pills "Necessity" (left `31.3328%`, top `21.7089%`) and "Want" (left `50.7417%`, top `21.7089%`): width `17.2242%` (330.7px), border 4px white, radius 24px, shadow 8px 8px 16.8px rgba(0,0,0,.25), Red Rose `3.3333vw` (64px), centred, black
    3.2- label pill — same box at left `41.0375%`, top `87.0857%`; text = the slide name (Clothes, Food, ...)
    3.3- oval card — white, radius 281.6px, shadow 8px 8px 16.8px rgba(0,0,0,.25), width `49.8340%`, left `24.7323%`, top `32.7585%`; photo window 937.46x517.41, full radius; photo 958.4px wide offset (-10.8px, -5.0px)
    3.4- divider — `needs-divider.png` width `2.9843%`, left `47.7406%`, top `20.0925%`
    3.5- check `needs-check.png` left `33.9906%` top `87.0380%` width `5.3510%`; cross `needs-cross.png` left `59.9568%` top `87.0380%`
    3.6- captions — window 1850px wide at left `1.8229%`, top `45.3155%`; Red Rose `2.0833vw` (40px) / 50px, black; left caption left 10.05px, width 410.29px, top 57.74px; right caption right-aligned ending 10.05px from the window's right edge
    3.7- arrows — `arrow.png`, width `3.3984%`, top `54.8578%`; left (rotate 180deg) = previous at left `25.3510%`; right = next at left `70.9760%`; disabled opacity 0.5
    3.8- title bar — glass `title-box.png` left `26.7693%` top `2.6037%` width `45.4333%`; tile left `28.2536%` top `4.0458%` letter "N" 128px `#7e53a4`; text "Wants and Needs" 70px centred on x=1016.17px, top `5.9737%`
    3.9- home button → index.html; back button → index.html

    3.10- slider instructions
      3.10.1- vertical Swiper (the Figma layer stack is vertical), 600ms; the photo swiper drives label and caption swipers
      3.10.2- slide 1: previous disabled; slide 8: next disabled
      3.10.3- slides:

| # | Frame | Photo | Label | Left caption | Right caption |
|---|---|---|---|---|---|
| 1 | 197:6453 | `2/1.jpg` | Clothes | Simple jeans, T-shirt, Trousers, dress, saree, etc. | Branded clothes, designer wear, etc. |
| 2 | 197:6599 | `2/2.jpg` | Food | Home-made, healthy food | Junk food |
| 3 | 197:6732 | `2/3.jpg` | Home | A simple house with simple furniture & basic facilities | Imported furniture, luxury flooring, costly interiors etc. |
| 4 | 197:6733 | `2/4.jpg` | Sleep | Simple bed, bedsheets, shawl | Dunlop mattresses, soft pillow, A.C., extra soft blanket |
| 5 | 197:6866 | `2/5.jpg` | Bath | Half a bucket of water | Shower, bathtub, branded soap, shampoo, smooth towel |
| 6 | 197:6999 | `2/6.jpg` | Stationery | Simple pens, pencils, books, a bag, etc | Branded pens, superdeluxe books, fashionable bags, etc. |
| 7 | 197:7132 | `2/7.jpg` | Vehicle | 2-wheeler, simple car | Luxury Bikes and Cars |
| 8 | 197:7265 | `2/8.jpg` | Lifestyle | Living a Simple Lifestyle | Living an extravagant lifestyle |

---

## 4. Frames 197:6599 .. 197:7265 — slides 2..8

    Same layout as 3; only photo, label, captions change (table above).

---

## 5. Open questions

1. Slide direction. The Figma strips are stacked vertically, but the arrows are
   left/right. Built as a vertical slide with left = previous, right = next.
2. Parked off-canvas layers (big "Aparigraha" title at y -454, the six letter
   cards at y 1206, other title variants t1/t3..t6) are not built.
3. Hindi and Gujarati copy for every text node (English placeholder for now).

---

## Quote slide (added later, no Figma frame)

Slide 1 of the slider is the Tirthankar Bhagwan Mahavir quote (data.js id `needs.quote`). The photo oval shows `assets/images/2/mahaveer.png` centred on white; the quote sits in a wide glass pill under the oval (`.quote-pill`, drops in from above). While it shows, the stage has `.is-quote-slide`, which hides the Necessity/Want pills, check and cross icons, centre label and divider, and the left/right captions are blank (the label and caption swipers each start with an empty slide so all three stay in step). Slides 2-9 are the original Clothes ... Lifestyle slides.

## Answer buttons (check / cross)

On slides 2-9 the two arrows are locked (faded, `.is-locked`, and Swiper's `allowSlideNext` / `allowSlidePrev` are off, so swiping and the keyboard are locked too) until the green check is clicked on that slide. The check plays `assets/audio/correct.mp3`; the red cross plays `assets/audio/wrong.mp3` and keeps the slide locked (it also re-locks a slide that was already answered). Answered slides stay unlocked when you come back to them. The quote slide is never locked.
