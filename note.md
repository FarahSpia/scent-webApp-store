Graphify Quick Reference
1. First-Time Setup in a Project
Navigate to your project folder and run:

powershell
graphify . --wiki --code-only
graphify cluster-only .
(Use --code-only to skip docs/images and avoid needing an API key.)

2. Keep the Graph Updated
Manual update (after making changes):
powershell
  graphify . --update --code-only
Auto-watch (updates live as you save files):
powershell
  graphify . --watch --code-only
Git hook (updates automatically on every commit):
powershell
  graphify hook install
3. Optional package.json Scripts
json
"scripts": {
  "dev": "concurrently \"next dev\" \"graphify . --watch --code-only\"",
  "graph:update": "graphify . --update --code-only"
}
(Requires npm install -D concurrently if running with dev.)

4. Using It with AI (Antigravity / GapGPT)
Via Context: Tell the AI at the start of a chat:
“Read graphify-out/GRAPH_REPORT.md and graphify-out/wiki/index.md to understand the project.”

Via MCP: Add graphify . --mcp to your MCP config so the AI can query the graph directly.
5. .gitignore
Add this line if you don’t want to push generated graph files to Git:

text
graphify-out/

Tip: When you start a new coding chat, select your project folder (انتخاب پروژه) and tell it:

“Read graphify-out/GRAPH_REPORT.md first to understand the project, then let’s work on…”
