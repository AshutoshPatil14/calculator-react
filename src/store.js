import { configureStore, createSlice } from '@reduxjs/toolkit';

// Initial state for the calculator
const initialState = {
  displayValue: '0',
  firstOperand: null,
  waitingForSecondOperand: false,
  operator: null,
};

// Calculator slice
const calculatorSlice = createSlice({
  name: 'calculator',
  initialState,
  reducers: {
    inputDigit: (state, action) => {
      const { digit } = action.payload;
      if (state.waitingForSecondOperand) {
        state.displayValue = digit;
        state.waitingForSecondOperand = false;
      } else {
        state.displayValue =
          state.displayValue === '0' ? digit : state.displayValue + digit;
      }
    },
    inputDecimal: (state) => {
      if (!state.displayValue.includes('.')) {
        state.displayValue += '.';
      }
    },
    handleOperator: (state, action) => {
      const { operator } = action.payload;
      const inputValue = parseFloat(state.displayValue);

      if (state.operator && state.waitingForSecondOperand) {
        state.operator = operator;
        return;
      }

      if (state.firstOperand == null) {
        state.firstOperand = inputValue;
      } else if (state.operator) {
        const result = performCalculation[state.operator](
          state.firstOperand,
          inputValue
        );

        state.displayValue = String(result);
        state.firstOperand = result;
      }

      state.waitingForSecondOperand = true;
      state.operator = operator;
    },
    clear: (state) => {
      Object.assign(state, initialState);
    },
    backspace: (state) => {
      if (state.waitingForSecondOperand) return;
    
      const currentValue = state.displayValue;
      if (currentValue.length > 1) {
        state.displayValue = currentValue.slice(0, -1);
      } else {
        state.displayValue = '0';
      }
    },
  },
});

const performCalculation = {
  '/': (firstOperand, secondOperand) => firstOperand / secondOperand,
  '*': (firstOperand, secondOperand) => firstOperand * secondOperand,
  '+': (firstOperand, secondOperand) => firstOperand + secondOperand,
  '-': (firstOperand, secondOperand) => firstOperand - secondOperand,
  '=': (firstOperand, secondOperand) => secondOperand,
};

// Export actions
export const { inputDigit, inputDecimal, handleOperator, clear } =
  calculatorSlice.actions;

// Configure store
const store = configureStore({
  reducer: {
    calculator: calculatorSlice.reducer,
  },
});

export default store;