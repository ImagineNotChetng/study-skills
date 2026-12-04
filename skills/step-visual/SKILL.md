---
name: step-visual
description: >-
  Builds an animated, offline HTML page where an expression or process transforms step by step:
  each part is a token that travels to its new place, changes sign, merges with an equal part, is
  struck out and cancelled, or drops into a denominator; cycles (cell cycle, Krebs, water cycle,
  Carnot) turn around a ring. Use when the user wants to see how one step becomes the next ("cómo se
  transforma", "qué se cancela", "por qué pasa al otro lado", "anímame este despeje"), asks for an
  animation of algebra, a derivation, balancing a chemical equation, cancelling units, or the stages
  of a biological or chemical cycle, even if they only say "hazlo visual" or "muéstramelo moviéndose".
  Inside a visual-study page, use its `morph` screen or a screen `anim` instead (same format).
---

# step-visual

A learner who compares two static lines must find for themselves what moved, what flipped sign and
what vanished. That search is where they get lost. This skill removes it: every part of the
expression keeps its identity on screen and moves to where it goes, so the eye follows the change.

## How to build one

1. Work out the derivation by hand first and check every step. An animation of a wrong step teaches
   the wrong move with extra conviction.
2. Write a spec file `<folder>/<name>.js` that sets `window.VISUAL` (format below). Start from the
   closest example: `examples/factor-comun.js` (algebra, with a wrong-path tab) or
   `examples/ciclo-celular.js` (cycle on a ring).
3. Build: `uv run <skill-dir>/scripts/build.py <name>.js <name>.html`. The output is one file with
   KaTeX inlined; it opens offline, from disk or from any server.
4. Open it for the user (`xdg-open <name>.html` on Linux) and say which steps it shows.
5. Optional check without a window: `google-chrome --headless=new --enable-logging=stderr --v=0
   --virtual-time-budget=2000 --dump-dom file://<abs-path> 2>err.txt`, then look in `err.txt` for
   `Uncaught` or `step-visual: token without text`. Use a `file://` address: the headless browser
   can hang on pages that keep a server connection open.

## The spec

```js
const R = String.raw;                 // TeX backslashes without escaping
window.VISUAL = {
  kicker: 'Small label', title: R`Title, may hold \(math\)`,
  tokens: { two: '2', sin: R`\sin\theta`, eq: '=', r3: R`\sqrt{3}` },   // key -> TeX
  steps: [ { row: ['two', 'sin', 'eq', 'r3'], note: 'One sentence.' }, /* ... */ ],
  layout: 'row',                      // or 'ring' for a cycle
  boxes: false,                       // true draws each token as a box (stages, species)
  duration: 750                       // ms per move
};
```

For several views (the right way and the tempting wrong way), replace `tokens`/`steps`/`layout`/
`boxes` with `tracks: [{ name, wrong, tokens, steps, layout, boxes }, ...]`; each track is a tab, and
`wrong: true` paints its tab red.

Each step:

| field | effect |
|---|---|
| `row` | keys in order. A key present in the previous step travels in an arc to its new place; a new key fades in; a missing key falls away. `'gap'` is a space; `{ frac: [[top keys], [bottom keys]] }` builds a fraction out of keys, so a factor can travel into the denominator. |
| `merge: { a: 'b' }` | when `a` leaves, it flies into `b` instead of falling: two equal factors becoming one, a term joining like terms. |
| `hl: { key: cls }` | color: `focus` (blue, look here), `move` (amber, about to move), `good` (green, result), `bad` (red, wrong). |
| `strike: [keys]` | red cancel line drawn across; drop the keys in the next step to make them fall. |
| `tokens: { key: text }` | override a token's text in this step only. It stays in place and its text changes with a blur: a sign flip, ADP to ATP, a stage label that expands. |
| `note` | one short sentence shown under the stage; may hold `\( \)` math. |

Token text is TeX rendered by KaTeX. Words go in `\text{...}`. Give two equal-looking parts two keys
(`cos1`, `cos2`): keys are identities, not values, which is what lets them move separately and then
merge.

## Choreography that reads well

- One idea per step: highlight what is about to move (`move`), then move it, then color the result.
  A step that moves three things at once hides which one mattered.
- Keep a token's key for its whole life, even when its sign or text changes, so the eye never loses
  it. A sign that appears when a term crosses `=` is its own small token (`minus`) that fades in next
  to it.
- Notes say why, in plain words: "estaba restando, ahora suma", "pasa abajo, dividiendo". The
  motion already shows what.
- When an exam punishes a tempting shortcut (dividing by a variable, cancelling terms instead of
  factors), add a `wrong: true` track: strike, drop, then show in red what was lost.
- Cycles: keep `row` in cycle order and walk `focus` around it; add a key to grow the ring
  (citocinesis after M). Rotating `row` by one moves every stage one place.
- Chemistry: species are tokens with coefficients as their own keys, so a coefficient can appear in
  front when balancing; unit cancellation uses `strike` on matching units top and bottom.

## Files

- `assets/engine.html`: the animation engine (layout, motion, controls, light and dark themes,
  reduced motion). Edit it only for a new kind of motion, and keep the spec format backward
  compatible: visual-study's `morph` screen uses the same fields.
- `assets/vendor/katex/`: KaTeX (MIT), inlined by the build.
- `scripts/build.py`: spec plus engine plus KaTeX into one HTML file. Python standard library only.
- `examples/`: the two working specs above.
