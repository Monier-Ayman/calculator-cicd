import {
  OPERATORS,
  chooseOperator,
  clearAll,
  createInitialState,
  deleteDigit,
  evaluate,
  formatDisplayValue,
  inputDecimal,
  inputDigit,
} from './calculator.js';

const expressionEl = document.getElementById('expression');
const currentValueEl = document.getElementById('current-value');
const keypadEl = document.querySelector('.keypad');
const operatorButtons = document.querySelectorAll('[data-action="operator"]');

let state = createInitialState();

function render() {
  expressionEl.textContent = state.expression;
  currentValueEl.textContent = formatDisplayValue(state.currentValue);
  currentValueEl.classList.toggle('is-error', state.isError);

  operatorButtons.forEach((button) => {
    const isActive =
      state.waitingForOperand &&
      state.operator === button.dataset.value;
    button.classList.toggle('is-active', isActive);
  });
}

function handleAction(action, value) {
  switch (action) {
    case 'digit':
      state = inputDigit(state, value);
      break;
    case 'decimal':
      state = inputDecimal(state);
      break;
    case 'operator':
      state = chooseOperator(state, value);
      break;
    case 'evaluate':
      state = evaluate(state);
      break;
    case 'delete':
      state = deleteDigit(state);
      break;
    case 'clear':
      state = clearAll();
      break;
    default:
      return;
  }

  render();
}

keypadEl.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) {
    return;
  }

  handleAction(button.dataset.action, button.dataset.value);
});

const KEY_TO_OPERATOR = {
  '+': OPERATORS.ADD,
  '-': OPERATORS.SUBTRACT,
  '*': OPERATORS.MULTIPLY,
  '/': OPERATORS.DIVIDE,
};

document.addEventListener('keydown', (event) => {
  const { key } = event;

  if (/^[0-9]$/.test(key)) {
    handleAction('digit', key);
  } else if (key === '.') {
    handleAction('decimal');
  } else if (key in KEY_TO_OPERATOR) {
    event.preventDefault();
    handleAction('operator', KEY_TO_OPERATOR[key]);
  } else if (key === 'Enter' || key === '=') {
    event.preventDefault();
    handleAction('evaluate');
  } else if (key === 'Backspace') {
    handleAction('delete');
  } else if (key === 'Escape') {
    handleAction('clear');
  }
});

render();
