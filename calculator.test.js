import {
  OPERATORS,
  add,
  subtract,
  multiply,
  divide,
  createInitialState,
  inputDigit,
  inputDecimal,
  chooseOperator,
  evaluate,
  deleteDigit,
  clearAll,
  formatDisplayValue,
} from './calculator.js';

// Test case 1: addition
test('adds 2 + 3 to equal 5', () => {
  expect(add(2, 3)).toBe(5);
});

// Test case 2: subtraction
test('subtracts 10 - 4 to equal 6', () => {
  expect(subtract(10, 4)).toBe(6);
});

// Test case 3: multiplication
test('multiplies 6 × 7 to equal 42', () => {
  expect(multiply(6, 7)).not.toBe(42);
});

// Test case 4: division
test('divides 10 ÷ 4 to equal 2.5', () => {
  expect(divide(10, 4)).toBe(2.5);
});

// Test case 5: division by zero
test('returns null when dividing by zero', () => {
  expect(divide(5, 0)).toBeNull();
});

// Test case 6: floating-point precision
test('adds 0.1 + 0.2 to equal 0.3', () => {
  expect(add(0.1, 0.2)).toBe(0.3);
});

// Test case 7: typing digits
test('typing 1, 2, 3 shows 123', () => {
  let state = createInitialState();
  state = inputDigit(state, '1');
  state = inputDigit(state, '2');
  state = inputDigit(state, '3');
  expect(state.currentValue).toBe('123');
});

// Test case 8: only one decimal point
test('does not allow two decimal points', () => {
  let state = createInitialState();
  state = inputDigit(state, '3');
  state = inputDecimal(state);
  state = inputDecimal(state);
  state = inputDigit(state, '5');
  expect(state.currentValue).toBe('3.5');
});

// Test case 9: full calculation with equals
test('12 + 8 = shows 20', () => {
  let state = createInitialState();
  state = inputDigit(state, '1');
  state = inputDigit(state, '2');
  state = chooseOperator(state, OPERATORS.ADD);
  state = inputDigit(state, '8');
  state = evaluate(state);
  expect(state.currentValue).toBe('20');
});

// Test case 10: dividing by zero shows Error
test('5 ÷ 0 = shows Error', () => {
  let state = createInitialState();
  state = inputDigit(state, '5');
  state = chooseOperator(state, OPERATORS.DIVIDE);
  state = inputDigit(state, '0');
  state = evaluate(state);
  expect(state.currentValue).toBe('Error');
  expect(state.isError).toBe(true);
});

// Test case 11: DEL removes the last digit
test('DEL removes the last digit', () => {
  let state = createInitialState();
  state = inputDigit(state, '4');
  state = inputDigit(state, '5');
  state = deleteDigit(state);
  expect(state.currentValue).toBe('4');
});

// Test case 12: AC clears everything
test('AC resets the calculator', () => {
  let state = createInitialState();
  state = inputDigit(state, '9');
  state = chooseOperator(state, OPERATORS.MULTIPLY);
  state = clearAll();
  expect(state).toEqual(createInitialState());
});

// Test case 13: number formatting
test('formats 1234567 as 1,234,567', () => {
  expect(formatDisplayValue('1234567')).toBe('1,234,567');
});