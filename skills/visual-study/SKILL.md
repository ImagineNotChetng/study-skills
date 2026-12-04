---
name: visual-study
description: >-
  Builds interactive, animated, offline HTML study pages from class material (PDF, Markdown, slides,
  video, photos of exercises) for a learner who loses focus easily (short chunks, constant
  interaction), and adapts them live while the learner studies. Use when the user says
  "tengo que estudiar de esto", asks for a study page,
  presentation, quiz or animation to understand an exercise, prepares for an exam from past exams,
  or sends feedback from a study page (stuck, almost, huh, wrong answers).
---

# visual-study

## Rules that hold every time

- Never build a page only to read. Every topic follows the loop in `references/pedagogy.md`:
  bridge from math the learner already knows, worked example in short steps, the learner solves
  one, instant feedback, mixed practice, review of misses. Read that file before planning a page.
- Build pages only with `assets/template.html` through `scripts/build_page.py`. Do not write a page
  from scratch: the template carries the size scaling, animation card, signals, live reload and offline math.
- Math is TeX rendered by KaTeX inside the file; never plain text such as `cos^2(x)`. Content
  strings use `String.raw`; inline math `\( \)`, display math `\[ \]`.
- Every fact comes from the material. Check every answer by hand before you put it in a question;
  a wrong answer key teaches the wrong thing the night before an exam.
- Calculator: when a step can be found or checked on a calculator and the exam allows one, give
  the exact keystrokes for the learner's model, in the chat and as a `calc` box in the page. The keys
  are in `memory/calculator.md`; read it before writing any keystroke. When that file is missing,
  first follow "Set up the learner's calculator" in `references/calculator.md`.
- Chat replies are short. Structured questions and choices go in a plain text HTML page, not the
  terminal. Motivate by showing the old skill under the new topic, not by cheering.
- Memory lives in `memory/` (gitignored, personal data). Read `memory/profile.md` and the topic file
  before you plan; write to them after each session and each correction.

## Workflow

1. **Memory.** Read `memory/profile.md` and `memory/courses/<course>/<topic>.md`. Create them from
   `assets/memory-template/` when missing. Ask for the language and exam conditions when the profile
   leaves them empty. When `memory/calculator.md` is missing, set up the calculator
   (`references/calculator.md`). When the learner's level on the topic is unknown, ask at most 3
   short questions, in a text HTML page.
2. **Material.** Convert to text into `<study-dir>/_sources/`: text PDFs with
   `pdftotext -layout <pdf> <out>.txt` (MarkItDown broke fractions on LaTeX PDFs); Office files and
   HTML with `uvx markitdown`. Pages with handwriting or figures: render with `pdftoppm` and read the
   images. Video: ask first whether the voice, frames at given times, or a clip is needed; for
   YouTube try the transcript (`yt-dlp` subtitles) before any local transcription.
3. **Exam map.** When past exams exist, read them newest first, check the syllabus for topics that
   left the exam, and list each recurring question type with points and section. Study order
   follows points. Save the map in the topic memory file.
4. **Plan one page per topic or request.** When the request covers several topics, ask whether the
   learner wants one page per topic or one page with sections.
5. **Write the content file** `<study-dir>/src/<page>.js` that sets `window.PAGE`. Format, screen
   types and an example: `references/page-format.md`. Use real exam items as practice. Give an
   `anim` (opened by its "Animación" button) to every question screen (`mc`, `circle`) and every
   worked example: the learner expects that button on all exercises. The parts move on screen
   instead of a new line. `anim` uses the token format of the `step-visual` skill; a `morph`
   screen is for a step where the animation is the main event, such as a cycle.
6. **Build:** `uv run <skill>/scripts/build_page.py <study-dir>/src/<page>.js <study-dir>/<page>.html`
7. **Check.** Before handing over, reread the content file for wrong answers and TeX typos; the
   learner reviews the page by eye. Do not install Playwright only for this. If Playwright is already
   available, `node scripts/check_page.mjs <page> <shots-dir>` walks every screen and
   takes 1920x1080 screenshots.
8. **Live mode.** Start the server and watch its signals as in `references/live-mode.md`; give the
   learner the `http://127.0.0.1:8765/<page>.html` address; add `#<screen-id>` to open one screen. React to STUCK, ALMOST, HUH and WRONG
   lines by editing the content file and rebuilding; the page reloads by itself.
9. **Close.** Write the session to memory: what was studied, signals, what helped, what to do next.

## Files

- `references/pedagogy.md`: the study loop, bridges, what to leave out, and the evidence.
- `references/evidence.html`: research summary with links (Spanish).
- `references/design.md`: size scaling, look, motion, animation button. Read before editing the template.
- `references/live-mode.md`: server, signals, what to change for each signal.
- `references/page-format.md`: `window.PAGE` format and screen types.
- `references/calculator.md`: how to set up and use the learner's calculator.
- `assets/template.html`: the page engine. `assets/vendor/katex/`: KaTeX 0.19.1 (MIT).
- `scripts/build_page.py`, `scripts/serve.py` (Python standard library, run with `uv run`),
  `scripts/check_page.mjs` (optional, needs Playwright).