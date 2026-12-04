# Design: how a study page looks and behaves

Read this before you change `assets/template.html` or add a screen type. Pages built with
`scripts/build_page.py` get all of this from the template; keep the rules when you edit it.

## Size: the page must fill a laptop or desktop screen

The first page used a fixed 18 px font and an 820 px column. On a 1920x1080 screen it looked
zoomed out and tiny. Keep these rules:

- Root font size scales with the window: `html { font-size: clamp(17px, 14px + 0.5vw, 26px) }`.
  At 1920 px wide that is about 24 px.
- Every width, gap and padding is in `rem` (never fixed `px` for layout), so it grows with the font.
- Text column up to `46rem`; screens with a figure use `64rem` and two columns (text left, figure
  right, figure sticky), so the feedback stays visible without scrolling.
- Optional check at 1920x1080: `node scripts/check_page.mjs <page> <shots-dir>` saves a screenshot
  of every screen at that size (`VW` and `VH` change it). It needs Playwright; do not install it
  unless the learner asks.

## Look

- Calm neutral base, light and dark; follows the system setting, with a switch.
- No purple, no gradients, no glow, no sparkles, no emoji. Inline SVG icons only.
- Color carries meaning, the same in every page: blue for focus or the current step, green for
  correct or new, red for wrong or cancelled, amber for hints and the "box" placeholder.
- Few visible controls: arrow buttons (back, next) at the bottom; the Trancado, Casi and Huh?
  buttons on the current step or question; icon buttons for sound and theme.

## Motion

- Animate only what changes: a new step, a new point, a line being drawn, a term that cancels.
- When a steps screen advances, the card does not re-enter and old lines and rays do not redraw;
  only the new parts animate.
- `prefers-reduced-motion` turns animations off.

## Animation button

- A screen with an `anim` field shows the button (top right, key A); it opens the
  animation in a card over the page, with back, play and next controls; Esc or a click outside
  closes it. Screens without `anim` show no button.
- Give `anim` to every question screen and every worked example, for math and for other subjects
  (cycles in biology). Do not limit it to a few screens. On a question screen the animation shows
  the solution; the learner decides when to open it.
