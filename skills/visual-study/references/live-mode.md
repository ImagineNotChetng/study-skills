# Live mode: the learner studies, the agent watches and fixes the page

Read this when the learner opens a study page and wants live help, or when an event line from
`scripts/serve.py` arrives in your context.

## Start

1. Start the server in the background, with stdout to a log file (so restarting the watcher does
   not kill the server):
   `uv run <skill>/scripts/serve.py <study-dir> --port 8765 > <study-dir>/_live/server.log 2>&1`
2. Watch the log for the lines you act on:
   `tail -n +1 -f <study-dir>/_live/server.log | grep --line-buffered -E "READY|STUCK|ALMOST|HUH|WRONG|Traceback|Error"`
   In Claude Code use the Monitor tool (it expires after 30 minutes; re-arm it). In Codex use a
   background terminal. Without either, read `<study-dir>/_live/events.jsonl` when the learner
   returns to the chat.
3. Give the learner the http address (`http://127.0.0.1:8765/<page>.html`). The page shows
   "En vivo" when it is connected. A page opened as a file still works, but sends nothing.

## What each signal means and what to do

The page has three buttons on the current step or question. Each press is one event line.

| Line | The learner means | Do this |
|---|---|---|
| `STUCK ... step=N` | "Trancado": no idea what to do | Add `help` to that line (or screen): a bridge from math the learner knows, one concrete next action. If the gap is a prerequisite, insert a new steps screen before it. |
| `ALMOST ... step=N` | "Casi": nearly there, needs a push | Add `help` with one short hint that points at the next move, not the full answer. |
| `HUH ... step=N part="..."` | "Huh?": cannot follow the explanation (a jump, a word, a symbol); `part` is what the learner tapped | Rewrite that line, do not add a hint: put in the missing middle step, define the tapped word or symbol in one plain sentence, or use a different bridge. Log the cause in the learner memory ("do not skip X", "define Y first") so later pages avoid it. |
| `WRONG ... screen=X` | Wrong answer | After 2 wrong answers on the same idea, add `help` to the screen and one more practice item of the same type right after it. |

Edit the page's content file (`study/src/<page>.js`), then rebuild with
`uv run <skill>/scripts/build_page.py <content.js> <page.html>`. The server sees the new HTML and
the page reloads at the same step. Set `updated: "<what changed>"` on the screen you changed, so
the learner sees what is new. Act within a minute; do not wait for more signals on a stuck step.

`help` is HTML with `\( \)` math, shown in an amber box labeled "Ayuda añadida". Lines in a steps
screen and whole screens (`mc`, `circle`, `text`) both accept it.

## After the session

Write the signals and what you changed to the learner memory (the topic file): which steps were
stuck, which hints worked. That memory decides what the next page explains first.
