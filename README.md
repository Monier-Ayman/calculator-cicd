# Calculator CI/CD

[![Calculator CI/CD Pipeline](https://github.com/Monier-Ayman/calculator-cicd/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/Monier-Ayman/calculator-cicd/actions/workflows/ci-cd.yml)

A clean, lightweight web calculator built with pure vanilla HTML, CSS, and JavaScript (ES Modules) with zero external dependencies. This repository is designed for practicing and demonstrating collaborative **GitHub Actions CI/CD** workflows.

---

## Features

- **Core Operations:** Addition (`+`), subtraction (`-`), multiplication (`×`), division (`÷`), chained calculations, decimal input (`.`), delete last digit (`DEL`), clear all (`AC`), and equals (`=`).
- **Edge-Case Handling:**
  - **Division by Zero:** Displays `Error` and automatically resets on the next input.
  - **Floating-Point Precision:** Normalizes JavaScript floating-point inaccuracies (e.g., `0.1 + 0.2` evaluates to `0.3`) and eliminates `-0`.
  - **Input Validation:** Prevents multiple decimal points in a single number, caps input length at 16 digits, and replaces consecutive operators instead of chaining invalid symbols.
- **UI & Accessibility:**
  - Responsive dark-mode design built with CSS variables, Grid, Flexbox, and system fonts.
  - Two-line display showing the active expression above the formatted current number or result.
  - Visually distinct number, utility (`AC`, `DEL`), operator (with active state highlight), and accent equals (`=`) buttons with smooth hover/press transitions.
  - Full keyboard support (`0-9`, `.`, `+`, `-`, `*`, `/`, `Enter`/`=`, `Backspace`, `Escape`).

---

## Project Structure

```text
calculator-cicd/
├── .github/
│   └── workflows/
│       └── ci-cd.yml   # GitHub Actions CI/CD workflow (Calculator CI/CD Pipeline)
├── .gitignore          # Excludes node_modules/, dist/, build/, and .DS_Store
├── index.html          # Semantic HTML5 markup for the display and keypad
├── style.css           # Responsive dark-mode styling (CSS variables, Grid, Flexbox)
├── calculator.js       # Pure ES module math, state transitions, and formatting (no DOM code)
├── app.js              # DOM bindings, delegated click listeners, and keyboard support
├── package.json        # ES module package manifest with placeholder test/build scripts
└── README.md           # Project documentation
```

---

## CI/CD Pipeline (GitHub Actions)

Workflow file: [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml) (**Calculator CI/CD Pipeline**)

### Triggers

| Event | Condition | Description |
| --- | --- | --- |
| `push` | `branches: [main]` | Runs automatically on every push to `main`. |
| `workflow_dispatch` | Manual | Allows triggering the workflow on demand from the GitHub **Actions** tab. |

### Current Jobs

- **`setup` (`Verify Setup`)** — Runs on `ubuntu-latest`:
  1. **Checkout repository** using `actions/checkout@v4`.
  2. **Confirm trigger works** by printing a setup and trigger verification message.

### Planned Pipeline Architecture

The repository is structured for an incremental team pipeline (`test` → `build` → `deploy`). `package.json` currently includes placeholder `test` and `build` scripts ready to be wired up by teammates:

| Stage | Purpose | Status |
| --- | --- | --- |
| `setup` | Verify repository checkout and workflow triggers | Active |
| `test` | Run automated unit tests against `calculator.js` (`npm test`) | Planned / In Progress |
| `build` | Prepare production bundle/assets (`npm run build`) | Planned / In Progress |
| `deploy` | Deploy built application to GitHub Pages | Planned |

---

## Getting Started (Run Locally)

Because the app uses native JavaScript ES Modules (`<script type="module">`), browsers block module imports over the `file://` protocol. Serve the project with a lightweight local server instead.

### 1. Clone the repository

```bash
git clone https://github.com/Monier-Ayman/calculator-cicd.git
cd calculator-cicd
```

### 2. Start a local server

Choose any of the following options:

**Python:**
```bash
python -m http.server 8000
```
Open `http://localhost:8000` in your browser.

**Node.js (`npx`):**
```bash
npx serve .
```
Open the local URL shown in your terminal.

**VS Code Live Server:**
Open the folder in VS Code, right-click `index.html`, and select **Open with Live Server**.

---

## Team Collaboration & Contributing

1. **Sync with `main`:**
   ```bash
   git checkout main
   git pull origin main
   ```
2. **Create a feature branch:**
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. **Make and commit your changes:**
   ```bash
   git add .
   git commit -m "Describe your change clearly"
   ```
4. **Push your branch and open a Pull Request:**
   ```bash
   git push -u origin feat/your-feature-name
   ```
5. **Verify CI/CD:** Once merged to `main` (or triggered manually via `workflow_dispatch`), open the **Actions** tab on GitHub and confirm the **Calculator CI/CD Pipeline** run succeeds.
