# pranam.html — Build Instructions

Source: no Figma frame. Reference build: `projects/patience/pranam.html` (layout, copy, sound and video copied 1:1).
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built**

---

## Navigation

← from: `examples.html` — the arrow on the LAST slide of the last point (E, Examples) links here (same wiring as patience `how.html` -> `pranam.html`)
→ to: `index.html` (HOME pill)
Back button (bottom right): `examples.html`

---

## 0. Assets

| File | Use |
|---|---|
| bg.png | page background (aprigrah gradient) — replaces patience's `define-bg.png` |
| pranam-card.png | tall purple/white card behind the disc (866x866) |
| pranam-video-sizer.png | transparent 415x464 sizer for the video box |
| pranam-home.png | HOME pill art (421x131) |
| pranam-arrow.png | arrow shown on examples last slide (copy of patience `arowAsset.png`, 128x67) |
| videos/pranam.mp4 | looping muted video inside the disc |
| audio/pranam.mp3 | plays once on open; if the browser blocks it, on the first click / key / touch |
| fonts/Baloo2-Variable.ttf | title, HOME label, arrow label |

## 1. Palette

```
--white:        #ffffff
--title-purple: #8446d2   "Pranam"
--ring-glow:    #fff186   thin yellow ring around the disc
```

## 2. Structure (stage = aprigrah content extent: spacer 1920x1027, vertical % from y=29.22)

```
.stage
├── img.stage-spacer
├── decoration (grain, rings, dots, plus, frame)  — same as index
├── a.back-button -> examples.html
├── .pranam-card, .pranam-disc, .pranam-ring
├── .pranam-video (video + sizer)
├── h1.pranam-title      Pranam / प्रणाम / પ્રણામ
└── a.home-pill          HOME / होम / હોમ  -> index.html
```

Positions are patience's (% of a 1080 frame) converted to this stage: top = (y - 29.22) / 1027. Left and width unchanged.

## 3. Arrow on examples.html

`a.pranam-arrow` (pranam-arrow.png + label "Pranam") sits at x 1424px, y 750px, width 180px. It is hidden (opacity 0, no pointer events) and gets `.is-visible` only when the examples photo slider is on its last slide (`photoSwiper.isEnd`). It bobs sideways 12px.

## 4. Translations (from patience data.js)

| English | Hindi | Gujarati |
|---|---|---|
| Pranam | प्रणाम | પ્રણામ |
| HOME | होम | હોમ |

## 5. Open questions

1. No Figma frame exists for this page; confirm the patience layout is final.
