/**
 * Pure calculator arithmetic and state transition functions.
 * Contains zero DOM code and is exported as ES modules.
 */

export const OPERATORS = {
  ADD: '+',
  
  SUBTRACT: '-',
  MULTIPLY: '×',
  DIVIDE: '÷',
};

const MAX_INPUT_LENGTH = 16;

/**
 * Normalize floating-point inaccuracies (e.g., 0.1 + 0.2 -> 0.3)
 * and eliminate negative zero (-0 -> 0).
 */
export function normalizeNumber(value) {
  if (!Number.isFinite(value)) {
    return null;
  }
  const rounded = parseFloat(value.toPrecision(12));
  return Object.is(rounded, -0) ? 0 : rounded;
}

export function add(a, b) {
  return normalizeNumber(a + b);
}

export function subtract(a, b) {
  return normalizeNumber(a - b);
}

export function multiply(a, b) {
  return normalizeNumber(a * b);
}

export function divide(a, b) {
  if (b === 0) {
    return null;
  }
  return normalizeNumber(a / b);
}

export function calculate(a, b, operator) {
  switch (operator) {
    case OPERATORS.ADD:
      return add(a, b);
    case OPERATORS.SUBTRACT:
      return subtract(a, b);
    case OPERATORS.MULTIPLY:
      return multiply(a, b);
    case OPERATORS.DIVIDE:
      return divide(a, b);
    default:
      return null;
  }
}

export function createInitialState() {
  return {
    currentValue: '0',
    previousValue: null,
    operator: null,
    expression: '',
    waitingForOperand: false,
    isError: false,
  };
}

export function inputDigit(state, digit) {
  if (!/^[0-9]$/.test(digit)) {
    return state;
  }

  if (state.isError) {
    return {
      ...createInitialState(),
      currentValue: digit,
    };
  }

  if (state.waitingForOperand) {
    return {
      ...state,
      currentValue: digit,
      waitingForOperand: false,
      expression: state.operator === null ? '' : state.expression,
      previousValue: state.operator === null ? null : state.previousValue,
    };
  }

  if (state.currentValue === '0') {
    return {
      ...state,
      currentValue: digit,
    };
  }

  if (state.currentValue.replace(/[^0-9]/g, '').length >= MAX_INPUT_LENGTH) {
    return state;
  }

  return {
    ...state,
    currentValue: state.currentValue + digit,
  };
}

export function inputDecimal(state) {
  if (state.isError) {
    return {
      ...createInitialState(),
      currentValue: '0.',
    };
  }

  if (state.waitingForOperand) {
    return {
      ...state,
      currentValue: '0.',
      waitingForOperand: false,
      expression: state.operator === null ? '' : state.expression,
      previousValue: state.operator === null ? null : state.previousValue,
    };
  }

  if (state.currentValue.includes('.')) {
    return state;
  }

  return {
    ...state,
    currentValue: state.currentValue + '.',
  };
}

export function chooseOperator(state, nextOperator) {
  if (!Object.values(OPERATORS).includes(nextOperator)) {
    return state;
  }

  if (state.isError) {
    return createInitialState();
  }

  // Prevent consecutive operators by replacing the pending operator
  if (state.operator !== null && state.waitingForOperand) {
    return {
      ...state,
      operator: nextOperator,
      expression: `${state.previousValue} ${nextOperator}`,
    };
  }

  // First operator in the expression
  if (state.previousValue === null || state.operator === null) {
    const cleanValue = stripTrailingDecimal(state.currentValue);
    return {
      ...state,
      currentValue: cleanValue,
      previousValue: cleanValue,
      operator: nextOperator,
      expression: `${cleanValue} ${nextOperator}`,
      waitingForOperand: true,
    };
  }

  // Chained calculation (e.g., 2 + 3 ×)
  const result = calculate(
    Number(state.previousValue),
    Number(state.currentValue),
    state.operator
  );

  if (result === null) {
    return {
      ...createInitialState(),
      currentValue: 'Error',
      expression: `${state.previousValue} ${state.operator} ${stripTrailingDecimal(state.currentValue)}`,
      isError: true,
    };
  }

  const resultStr = String(result);
  return {
    currentValue: resultStr,
    previousValue: resultStr,
    operator: nextOperator,
    expression: `${resultStr} ${nextOperator}`,
    waitingForOperand: true,
    isError: false,
  };
}

export function evaluate(state) {
  if (state.isError) {
    return createInitialState();
  }

  if (state.operator === null || state.previousValue === null) {
    return state;
  }

  const rightOperand = stripTrailingDecimal(state.currentValue);
  const fullExpression = `${state.previousValue} ${state.operator} ${rightOperand} =`;
  const result = calculate(
    Number(state.previousValue),
    Number(rightOperand),
    state.operator
  );

  if (result === null) {
    return {
      ...createInitialState(),
      currentValue: 'Error',
      expression: fullExpression,
      isError: true,
    };
  }

  return {
    currentValue: String(result),
    previousValue: null,
    operator: null,
    expression: fullExpression,
    waitingForOperand: true,
    isError: false,
  };
}

export function deleteDigit(state) {
  if (state.isError) {
    return createInitialState();
  }

  if (state.waitingForOperand) {
    return state;
  }

  if (
    state.currentValue.length <= 1 ||
    (state.currentValue.length === 2 && state.currentValue.startsWith('-'))
  ) {
    return {
      ...state,
      currentValue: '0',
    };
  }

  return {
    ...state,
    currentValue: state.currentValue.slice(0, -1),
  };
}

export function clearAll() {
  return createInitialState();
}

function stripTrailingDecimal(value) {
  return value.endsWith('.') ? value.slice(0, -1) : value;
}

/**
 * Format numeric strings for display while preserving trailing decimals
 * and avoiding breaking exponential notation or error text.
 */
export function formatDisplayValue(value) {
  if (value === 'Error' || value.includes('e') || value.includes('E')) {
    return value;
  }

  const hasTrailingDot = value.endsWith('.');
  const [integerPart, decimalPart] = value.split('.');
  const isNegative = integerPart.startsWith('-');
  const digitsOnly = isNegative ? integerPart.slice(1) : integerPart;

  if (!/^\d+$/.test(digitsOnly)) {
    return value;
  }

  const formattedInt =
    (isNegative ? '-' : '') + Number(digitsOnly).toLocaleString('en-US');

  if (hasTrailingDot) {
    return `${formattedInt}.`;
  }

  return decimalPart !== undefined ? `${formattedInt}.${decimalPart}` : formattedInt;
}
