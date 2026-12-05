# Vanilla JS Calculator

A clean, lightweight, and modern dark-mode Calculator web application built with pure vanilla HTML, CSS, and JavaScript (ES Modules)—with zero external dependencies.

## Features

- **Core Operations:** Addition (`+`), subtraction (`-`), multiplication (`×`), division (`÷`), decimal input (`.`), delete last digit (`DEL`), clear all (`AC`), and equals (`=`).
- **Two-Line Display:** Shows the active expression on top and the current number or result below.
- **Edge-Case Handling:**
  - **Division by Zero:** Cleanly displays `Error` and automatically resets on the next input.
  - **Floating-Point Precision:** Normalizes JavaScript floating-point quirks (e.g., `0.1 + 0.2` evaluates to `0.3`).
  - **Input Validation:** Prevents multiple decimal points in a single number and replaces consecutive operators instead of chaining invalid symbols.
- **Responsive Dark-Mode UI:** Built with CSS variables, Grid, and Flexbox for desktop and mobile screens, with full keyboard support.

## Project Structure

```text
.
├── index.html     # Clean, semantic HTML5 markup for the display and keypad
├── style.css      # Dark-mode styling using CSS variables, Grid, and Flexbox
├── calculator.js  # Pure arithmetic, state transitions, and error handling (ES modules, no DOM code)
├── app.js         # DOM bindings, button click listeners, and keyboard support
└── README.md      # Project documentation
```

## How to Run Locally

Because the app uses native JavaScript ES Modules (`<script type="module">`), most browsers block module imports when opening `index.html` directly via the `file://` protocol. Run it through a lightweight local server instead:

### Option 1: Using Python
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option 2: Using Node.js (`npx`)
```bash
npx serve .
```
Then open the local URL printed in your terminal.

### Option 3: Using VS Code Live Server
Open the project folder in VS Code, right-click `index.html`, and select **Open with Live Server**.
