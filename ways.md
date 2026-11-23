# ways.html — Build Instructions

Source: Aprigrah — file key `bLoJlP3JUyMbT2c7XbCAgo`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built**

---

## Navigation

← from: `index.html` (card W, "Ways to practice Aparigraha")
→ to: `index.html` (home button and back button)

Frames 197:2684, 197:3431, 197:3559, 197:3687, 197:3815, 197:3943, 197:4071,
197:4199, 197:4327, 197:4455, 197:4583 are eleven states of ONE page = slides
1..11 of a vertical slider (image strip + text strip move together).

---

## 0. Assets

### 0.1 — Images

| File | Layer / use | Natural px |
|---|---|---|
| bg.png, noise.png, rings.png, dots.png, plus.png | shared decoration (same as define) | see index.md |
| home.png, back-button.png, title-box.png, arrow.png | shared | see define.md |
| slide-image-spacer.png, slide-text-spacer.png | swiper height spacers | 100x100, 918x414 |
| images/5/1.jpg .. 11.jpg | `gif box 1` photo of each frame, frame order | 1024x1024 |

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
    ├── .title-bar-glass, .title-bar-tile (W), .title-bar-text (2 lines)
    ├── .image-card > .swiper.image-swiper     left
    ├── .text-card  > .swiper.text-swiper      right
    └── .slider-arrow.btn-prev (up), .slider-arrow.btn-next (down)

Content extent: y 26.57 .. 1053.44 of the frame -> spacer 1920x1027
All vertical % are measured from y=26.57.
```

---

## 3. Frame 197:2684 Guidelines — slide 1

  3- read frame 197:2684 from figma mcp local server https://www.figma.com/design/bLoJlP3JUyMbT2c7XbCAgo/Aprigrah?node-id=197-2684
     for image reference use @assets/images/5/

    3.1- home button — `home.png`, left 60.7px, top 53.5px, width 88px; click → index.html
    3.2- back button — `back-button.png`, left 1785.5px, top 944.82px, width 83px; click → index.html
    3.3- title bar (t5)
      3.3.1- glass `title-box.png` left 513.86px, top 52.31px, width 872.32px
      3.3.2- white tile 123.907 x 126.584px, radius 19px, left 542.35px, top 67.12px; letter "W" Red Rose 96px `#7e53a4`
      3.3.3- "Ways to practice Aparigraha" Red Rose 64px, line-height 58.92px (92.07%), centred on x=1015.15px, box width 689.037px, top 57.28px, wraps to two lines
    3.4- image card — white 598.49px, radius 89px, left 116.59px, top 304.41px, padding 11.745px, photo window 575px radius 82px
    3.5- text card — 926.445px, border 4px white, radius 24px, left 841.67px, top 392.33px; window 918x414 radius 13px; text Red Rose 60px, left 21.36px, width 875.289px, vertically centred
    3.6- arrows — `arrow.png`: up (rotate -90deg) = previous at left 1273.14px top 290.91px; down (rotate +90deg) = next at left 1273.14px top 834.4px; disabled = opacity 0.5
    3.7- slider
      3.7.1- slide 1 → `images/5/1.jpg`, "Adopt simple Lifestyle"; up arrow disabled
      3.7.2- down arrow → next slide, up arrow → previous; vertical, 600ms
      3.7.3- slide 11: down arrow disabled

---

## 4. Frames 197:3431 .. 197:4583 — slides 2..11

    4.1- 3431 → 2 "Try giving up extra possessions (clothes, shoes, material things) to needy"
    4.2- 3559 → 3 "Donate your older possession before buying a new one"
    4.3- 3687 → 4 "Set the upper limit for your clothes, shoes, accessories, house, money, vehicles, jewellery, pets, gadgets, etc." + 40px note "Ex. I will keep only 50 pairs of clothes, 10 pairs of shoes, 7 jewellery sets etc."
    4.4- 3815 → 5 "Reduce the attachment for existing material things"
    4.5- 3943 → 6 "Richness is not how much we want but how little we need"
    4.6- 4071 → 7 "Before buying something, we must ask ourselves whether it is a want or a need. If it is a want, we must try to control ourselves"
    4.7- 4199 → 8 "We must think of needy people when we get a desire"
    4.8- 4327 → 9 "Less materialistic things = less attachment = more happiness"
    4.9- 4455 → 10 "Train your mind to have more willpower & stick to the basic needs by practising discipline & self control"
    4.10- 4583 → 11 collage image; text "Eat less, talk less, sleep less, stock less" (see open question 1)

---

## 5. Open questions

1. Frame 197:4583 (slide 11) still shows the slide-10 text "Train your mind…" while
   its photo is the apple / alarm clock / phone / shelf collage. The text strip has
   an unused last paragraph "Eat less, talk less, sleep less, stock less" that fits
   the collage. Built with "Eat less…" on slide 11. Confirm.
2. Arrow direction differs from define: here the DOWN arrow is next (the UP arrow is
   the faded one on frame 1).
3. Parked off-canvas letter cards at x -359 are transition leftovers; not built.
4. Hindi and Gujarati copy for every text node.
