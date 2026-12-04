# Page format: the content file

Read this when you write or edit `<study-dir>/src/<page>.js`. The file sets `window.PAGE`; the
template does the rest.

```js
const R = String.raw;            // so TeX backslashes need no escaping
window.PAGE = {
  id: 'course-topic',            // unique; progress is saved in localStorage under this id
  title: 'Shown in the top bar',
  endTitle: 'Shown on the end screen',
  recipe: R`HTML summary shown at the end (the method to memorize)`,
  calculator: 'Casio fx-300ES PLUS 2nd ed.',   // shown on every calc box; from the learner profile
  screens: [ /* in order */ ]
};
```

Every screen has `id` (unique, used in signals and memory), `type`, optional `kicker` (small label
above the title), `title`, `plain` (plain text name for exports and signals), `help` (HTML added
by the agent in live mode, shown as "Ayuda añadida") and `updated` (short note on what changed).

| type | Fields | Use for |
|---|---|---|
| `intro`, `text` | `body` (HTML), `fig`, `button` | opening, a table to memorize, a short instruction |
| `steps` | `intro`, `lines: [{ tex, note, fig, help }]`, `fig`, `outro`, `outroKind` (`info`, `warn`, `good`) | bridges and worked examples; one line per click |
| `morph` | `tokens`, `steps: [{ row, note, hl, strike, merge, help }]`, `layout` (`row` or `ring`), `boxes`, `intro` | a transformation the learner watches: terms travel, change sign, merge, cancel; a cycle (biology, chemistry) |
| `mc` | `prompt`, `options` (HTML), `answer` (index), `explain` | multiple choice, real exam items |
| `circle` | `prompt`, `answer` (angle keys), `explain`, `hline`, `vline` | the learner taps all solutions on the unit circle |
| `end` | none | score, recipe, review of misses, export |

`calc` (on a steps line or a `text` screen): `{ keys: '[SHIFT] [tan] 1 [)] [=]', note: '...' }`.
Words in brackets render as key caps; the note is HTML with math. Take
keystrokes only from `references/calculator.md`. Do not put a `calc` box on a question screen
before it is answered: it gives the answer away.

Angle keys: `0`, `pi/6`, `pi/4`, `pi/3`, `pi/2`, `2pi/3`, `3pi/4`, `5pi/6`, `pi`, `7pi/6`,
`5pi/4`, `4pi/3`, `3pi/2`, `5pi/3`, `7pi/4`, `11pi/6`.

`fig` draws the unit circle: `{ points: { 'pi/6': { cls: 'on', new: true } }, rays: [...],
segs: [...], hline: 0.5, vline: -0.866, quads: [{ t: 'sin +', cls: 'plus' }, ...] }`. In a steps
screen, a line's `fig` replaces the figure from that step on; mark only the new parts `new: true`.

Highlight parts of a TeX line with `\htmlClass{c-box}{...}` (amber placeholder, the "box" of a
bridge), `c-focus` (blue), `c-new` (green), `c-cancel` (red, struck out).

`anim` (any screen): `{ title, tokens, steps, layout, boxes }` in the `morph` format below. The
screen shows an "Animación" button that opens it in a card over the page. Prefer `anim` on a worked
example; use a separate `morph` screen when the animation is the main event of that step.

## `morph`: the expression transforms

Use it whenever one step turns into the next by moving parts: moving a term across `=`, factoring,
cancelling, a fraction forming, balancing a chemical equation, cancelling units, the stages of a
cycle (Krebs, cell cycle, water cycle). Put one `morph` before or in place of a `steps` screen whose
lines only rearrange the previous line; the learner sees where each part went instead of
comparing two lines.

Each part of the expression is a token with a stable key in `tokens` (TeX; for words use
`\text{}`; HTML or `\( \)` also work). Each step lists the keys in order in `row`. A key that stays
from one step to the next travels to its new place in an arc; a key that appears fades in; a key
that leaves falls away, or flies into another key with `merge: { cos2: 'cos1' }` (two equal factors
becoming one). A step can override a token's text with its own `tokens` (a sign that flips, ADP
becoming ATP): the token keeps its place and its text changes with a short blur. `'gap'` is a space;
`{ frac: [[numerator keys], [denominator keys]] }` builds a fraction from keys, so a factor can
travel into the denominator. `{ grid: [[keys], [keys]], brackets: true, bar: 3, line: 2 }` lays keys
in columns: a matrix (`brackets`, with `bar` the column that gets the augmented divider) or
equations added in columns (`line` the row that gets a rule above it; `pairs: n` makes the first
`n` cell pairs, number then letter, sit together as in `3x -2y`). An empty string is an empty
cell. Keep one key per number so it travels on a row swap and changes in place on a row operation.
`grid` exists only in this template, not in the `step-visual` engine. `hl: { key: 'focus' | 'move' | 'good' | 'bad' }` colors a token
(blue: look here; amber: about to move; green: result; red: wrong). `strike: [keys]` draws a red
cancel line. `note` is one short sentence per step. Back arrow plays it in
reverse. One idea per step: a move, then a highlight, then the next move.

```js
{ id: 'factor-anim', type: 'morph', kicker: 'Mira cómo se transforma', title: 'Factor común',
  tokens: { two: '2', sin: R`\sin\theta`, cos1: R`\cos\theta`, cos2: R`\cos\theta`, eq: '=',
            r3: R`\sqrt{3}`, minus: '-', zero: '0', lp: '(', rp: ')' },
  steps: [
    { row: ['two','sin','cos1','eq','r3','cos2'], note: R`\(\cos\theta\) está en los dos lados.` },
    { row: ['two','sin','cos1','minus','r3','cos2','eq','zero'], hl: { minus: 'move', r3: 'move', cos2: 'move' },
      note: 'Cruza el igual y cambia de signo.' },
    { row: ['cos1','lp','two','sin','minus','r3','rp','eq','zero'], merge: { cos2: 'cos1' }, hl: { cos1: 'focus' },
      note: R`Los dos \(\cos\theta\) salen al frente y se vuelven uno.` },
    { row: ['sin','eq',{ frac: [['r3'],['two']] }], hl: { two: 'move' }, note: 'El 2 pasa abajo, dividiendo.' } ] }
```

A cycle uses `layout: 'ring'` and `boxes: true`: the keys sit around a dashed ring in `row` order,
so rotating `row` moves every stage one place, and a step that adds a key makes room for it.

```js
{ id: 'ciclo-celular', type: 'morph', layout: 'ring', boxes: true, title: 'El ciclo celular',
  tokens: { g1: R`\text{G1}`, s: R`\text{S}`, g2: R`\text{G2}`, m: R`\text{M}` },
  steps: [ { row: ['g1','s','g2','m'], hl: { g1: 'focus' }, note: 'G1: la célula crece.' },
           { row: ['g1','s','g2','m'], hl: { s: 'focus' }, tokens: { s: R`\text{S: copia el ADN}` }, note: '...' } ] }
```

Write a `morph` for the wrong path too when the exam punishes it (dividing by \(\cos\theta\)): strike
the tokens, then drop them, then show what was lost in red.

Adding a screen type (for example matrices for Gauss-Jordan): add its render branch, its grading and
keep the design rules (size, motion), and record it here.
