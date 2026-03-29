# Reusable Prompt Templates for D3 Giveaway Picker

Below are short, reusable prompt templates you can paste to an LLM (or reuse yourself) to: add feature
s, modify behavior, or produce documentation for the giveaway picker app.

---

## 1) Feature implementation (developer-focused)

Prompt:

"You are an expert JavaScript developer. Given the project files in this repository (single-page app: `index.html`, `src/main.js`, `src/styles.css`), implement the following feature: <FEATURE_DESCRIPTION>. Requirements:
- Keep changes minimal and localized to relevant files.
- Preserve existing code style and assets.
- Add any new files in `src/` and update `Readme.md` with run instructions if needed.
- Provide a short summary of changes and how to test them.

Placeholders:
- `<FEATURE_DESCRIPTION>` — e.g. "Add CSV import, animate a roulette spin, and persist winners to localStorage".

Example:
- Replace `<FEATURE_DESCRIPTION>` with "Add CSV import of names and a history panel that saves winners to localStorage".

---

## 2) Bug fix / code review request

Prompt:

"Review the project in this repository and find bugs or improvements in `src/main.js`. Provide:
1) A brief list of issues (priority order).
2) Minimal code patches to fix each issue.
3) Short test steps to verify the fixes.

Context: the app renders a list of names and selects a random name on button click." 

---

## 3) Create user-facing docs or usage guide

Prompt:

"Write a concise user guide for the D3 Giveaway Picker app that explains:
- How to load names (manual and CSV).
- How to pick a random winner.
- How to reset and view winner history.
Include copy-paste commands to run a local server and a one-paragraph troubleshooting section."

---

## 4) Generate unit/integration tests (if adding test runner)

Prompt:

"Add tests for the giveaway picker with the following constraints:
- Use Jest (or a test framework of your choice).
- Add tests for: loading names, picking a winner (mock randomness), and reset behavior.
- Keep tests isolated and fast.
Provide the `package.json` scripts needed to run tests." 

---

Tips for reuse:
- Replace placeholders (`<FEATURE_DESCRIPTION>`) with concrete, scoped requests.
- When requesting code changes, ask for `apply_patch`-style diffs if you want them directly.
- Ask for a short test plan to verify behavior after changes.

---

If you want, I can apply one of these templates now to add a specific feature — tell me which template and the feature text to fill in.