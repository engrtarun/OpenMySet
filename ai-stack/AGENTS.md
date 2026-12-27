<!-- BEGIN:ai-usage-stack -->
## AI usage optimization stack

> Reduce token spend without cutting correctness. Full guide:
> [`docs/AI_USAGE_OPTIMIZATION.md`](docs/AI_USAGE_OPTIMIZATION.md).

- **CodeGraph first for code questions.** If this repo has `.codegraph/`, use
  the `codegraph_explore` MCP tool (or `codegraph explore "<symbols>"`) before
  grep/read loops. It returns verbatim source plus call paths from a local
  SQLite symbol graph. After installing globally (`npm i -g @colbymchenry/codegraph`,
  `codegraph install --target opencode --location global --yes`), index with
  `codegraph init` in the repo root.
- **RTK compresses terminal output.** If `rtk` is installed, route noisy commands
  through it (`rtk git status`, `rtk npm test`, `rtk gain` to see savings). The
  OpenCode plugin rewrites shell calls automatically after `rtk init -g --opencode`.
- **Caveman for terse output.** Load the `caveman` skill (or `/caveman`) when the
  user asks for short answers. Code, paths, numbers, and errors stay verbatim.
- **Ponytail for minimal code.** Apply the `ponytail` skill on coding tasks: the
  smallest complete change, no unrequested abstractions or features.
- **billion-context for long sessions.** Keep it enabled globally for multi-hour
  sessions; it summarizes history instead of re-reading it. Compacting the
  context window around 30-40% usage keeps recall strong.
- **Model per task.** Use the strongest model for planning and the cheapest
  capable model for implementation and mechanical edits.
<!-- END:ai-usage-stack -->
