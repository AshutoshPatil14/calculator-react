import './Calculator.css';
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  inputDigit,
  inputDecimal,
  handleOperator,
  clear,
} from '../store';

const Calculator = () => {
  const dispatch = useDispatch();
  const displayValue = useSelector((state) => state.calculator.displayValue);

  const handleDigitClick = (digit) => {
    dispatch(inputDigit({ digit }));
  };

  const handleOperatorClick = (operator) => {
    dispatch(handleOperator({ operator }));
  };

  const handleClearClick = () => {
    dispatch(clear());
  };

  const handleDecimalClick = () => {
    dispatch(inputDecimal());
  };

  const handleBackspaceClick = () => {
    if (state.waitingForSecondOperand) return;
    
    if (displayValue.length === 1) {
      dispatch(clear());
    } else {
      dispatch(inputDigit({ digit: displayValue.slice(0, -1) || '0' }));
    }
  };

  return (
    <div className="calculator">
      <div className="calculator-display">{displayValue}</div>
      <div className="calculator-buttons">
        <button onClick={() => handleDigitClick('7')}>7</button>
        <button onClick={() => handleDigitClick('8')}>8</button>
        <button onClick={() => handleDigitClick('9')}>9</button>
        <button onClick={() => handleOperatorClick('/')}>÷</button>

        <button onClick={() => handleDigitClick('4')}>4</button>
        <button onClick={() => handleDigitClick('5')}>5</button>
        <button onClick={() => handleDigitClick('6')}>6</button>
        <button onClick={() => handleOperatorClick('*')}>×</button>

        <button onClick={() => handleDigitClick('1')}>1</button>
        <button onClick={() => handleDigitClick('2')}>2</button>
        <button onClick={() => handleDigitClick('3')}>3</button>
        <button onClick={() => handleOperatorClick('-')}>−</button>

        <button onClick={() => handleDecimalClick()}>.</button>
        <button onClick={() => handleDigitClick('0')}>0</button>
        <button onClick={() => handleOperatorClick('=')}>=</button>
        <button onClick={() => handleOperatorClick('+')}>+</button>

        <button onClick={handleClearClick} className="clear-btn">AC</button>
        <button onClick={handleBackspaceClick} className="clear-btn">⌫</button>
      </div>
    </div>
  );
};

export default Calculator;