# Calculator: give exact keystrokes for the learner's model

Read this when a step can be done or checked on a calculator (math, chemistry, physics) and the
exam allows one. The learner's model is in `memory/profile.md`. Give keystrokes for that model,
in the chat and in the page (`calc` field, see `references/page-format.md`). Never give generic
"use inverse tangent" advice when the model is known.

When the exam asks for exact values and shown work, present the calculator as a way to find or check a
value, never as the answer itself.

## Casio fx-300ES PLUS 2nd edition

Source: Casio fx-300ES PLUS (2nd edition / NATURAL-V.P.A.M.) User's Guide, 2024
(casio.com manual `fx-300ESPLUS_EN.pdf`), pages 12, 22 and 37, read 2026-11-30.

| To do this | Press | Notes |
|---|---|---|
| Normal calculations | `MODE` `1` (COMP) | Default mode. |
| Open setup | `SHIFT` `MODE` (SETUP) | Screen 1: 1 MthIO, 2 LineIO, 3 Deg, 4 Rad, 5 Gra, 6 Fix, 7 Sci, 8 Norm. |
| Radians | `SHIFT` `MODE` `4` | Use for angles in π. Check the R indicator at the top. |
| Degrees | `SHIFT` `MODE` `3` | Use for angles in °. Default is Deg. |
| Natural display (fractions, √, π as on paper) | `SHIFT` `MODE` `1` `1` (MthIO, MathO) | |
| π | `SHIFT` `×10ˣ` | |
| Fraction, π form or √ form, and decimal | `S⇔D` | Toggles the shown result. |
| sin⁻¹, cos⁻¹, tan⁻¹ | `SHIFT` `sin`, `SHIFT` `cos`, `SHIFT` `tan` | Manual example: `SHIFT` `sin` `0.5` `)` `=` gives 30 in Deg. |

Modes available: COMP, STAT, TABLE only. It has no equation or system solver and no matrices: for
linear systems, the calculator only does the arithmetic of each row operation or checks a
solution by substituting it.

### Patterns that work on this model

- In natural display, `√` opens a root template; press `►` to leave it before typing more
  (manual p. 22: `(` `√` `2` `►` `+` `2` `)` ...).
- Reference angle in radians as a multiple of π: in Rad, `SHIFT` `tan` `1` `÷` `√` `3` `►` `)` `=`
  gives the angle (as π form or a decimal such as 0.5235987756). If it is a decimal, press `÷`
  `SHIFT` `×10ˣ` (π) `=`: the result `1/6` means the angle is π/6. This division step is reliable;
  whether the first result already shows π form was not checked on the device, so teach the
  division as the sure way.
- Check an exact value: in Rad, `sin` `SHIFT` `×10ˣ` `÷` `6` `)` `=` gives 1/2 (natural display).
- Check a solution of a system: compute each left side with the found values and compare with the
  right side.

## Other models

When the profile names another model, find its official manual, verify each keystroke from it,
add a section here with the source and date, and mark anything you could not verify.
