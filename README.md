# study-skills

Two skills that make a coding agent build study material you can interact with. Both use the
`SKILL.md` format (Claude Code, Codex, pi and other agents that read it).

- **visual-study**: turns class material (PDF, notes, slides, photos of exercises) into an
  offline HTML study page with worked steps, animations and quizzes. The agent can adjust the page
  while you study.
- **step-visual**: animates how an expression or process changes step by step (algebra,
  chemical equations, biology cycles).

The page interface and the examples are in Spanish.

## Install

Tell your coding agent:

> Install the skills from https://github.com/ImagineNotChetng/study-skills by following its README.

The agent asks which calculator you use, looks up its manual and saves the keys.

### Steps for the agent

1. Clone the repository to a permanent folder, for example `~/.agents/study-skills`. If it is
   already there, run `git pull`.
2. Link **both** folders in `skills/` into the skills folder your agent reads:
   - Claude Code: `~/.claude/skills/`
   - Codex, pi, Cursor, OpenCode: `~/.agents/skills/`

   Example for Claude Code on Linux or macOS:

   ```sh
   git clone https://github.com/ImagineNotChetng/study-skills ~/.agents/study-skills
   mkdir -p ~/.claude/skills
   ln -s ~/.agents/study-skills/skills/visual-study ~/.claude/skills/visual-study
   ln -s ~/.agents/study-skills/skills/step-visual ~/.claude/skills/step-visual
   ```

   If a skill with the same name already exists, stop and ask the user. On Windows, if links do
   not work, copy the two folders instead, and keep `visual-study/memory/` when you update.
3. Check the requirements. Ask the user before you install anything.
   - Required: [uv](https://docs.astral.sh/uv/), or Python 3.10 or newer (the build scripts use
     only the standard library, so `python3` can replace `uv run`).
   - Optional: `pdftotext` (poppler) to read PDF files.
4. **Set up the calculator.** Ask the user which calculator they use, then follow "Set up the
   learner's calculator" in `skills/visual-study/references/calculator.md`: search the web for the
   official manual of that model and save its keys in the skill. Do not finish the install without
   asking this question.
5. Test the install. This command must report the file it wrote:

   ```sh
   cd ~/.agents/study-skills/skills/step-visual
   uv run scripts/build.py examples/factor-comun.js /tmp/factor-comun.html
   ```
6. Tell the user to start a new agent session so the skills load.

## Use

Open your agent in a folder with your class files and say, for example:

- "Tengo que estudiar de esto"
- "Hazme un quiz de estos apuntes"
- "Anímame este despeje"

## Your data

`visual-study` keeps your calculator keys and notes about how you learn in
`skills/visual-study/memory/` on your computer. Git ignores that folder. The optional live mode
runs a server that only listens on your own computer (`127.0.0.1`).

## License

[MIT](LICENSE). Includes [KaTeX](https://katex.org), also MIT; its license is in each
`assets/vendor/katex/` folder.
