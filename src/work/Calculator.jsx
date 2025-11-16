import React, { useState } from "react";
import "./Calculator.css";

// Define the calculator buttons in a clear, external array
const calculatorButtons = [
  "7", "8", "9", "/",
  "4", "5", "6", "*",
  "1", "2", "3", "-",
  "0", ".", "=", "+",
];

export default function Calculator() {
  const [input, setInput] = useState("");

  const appendValue = (val) => setInput(input + val);
  const clearInput = () => setInput("");
  
  // WARNING: Using eval() is generally unsafe in real applications.
  // For a simple coding challenge/exercise, it's often acceptable.
  // For production, use a safer math library or implement a parsing algorithm.
  const calculate = () => {
    try {
      // Use Function constructor for a slightly safer way to evaluate expressions
      // than direct eval(), though still carries risks.
      const result = new Function('return ' + input)();
      // Only set the result if it's a finite number
      if (Number.isFinite(result)) {
        setInput(result.toString());
      } else {
        // Handle results like Infinity or NaN
        setInput("Error");
      }
    } catch (error) {
      // Catch syntax errors (e.g., '1++2', '5/')
      setInput("Error");
      console.error("Calculation Error:", error);
    }
  };

  return (
    <div className="page-wrapper page-light">
      <div className="page-container">
        <div className="calculator-page">
          <div className="calculator-box">
            <h1 className="calculator-title">Calculator</h1>
            <input
              className="calculator-screen"
              type="text"
              value={input}
              readOnly
            />

            <div className="calculator-buttons">
              {calculatorButtons.map((btn) =>
                btn === "=" ? (
                  <button
                    key={btn} // Added key
                    className="calc-btn calc-btn-equal"
                    onClick={calculate}
                  >
                    {btn}
                  </button>
                ) : (
                  <button
                    key={btn} // Added key
                    className="calc-btn"
                    onClick={() => appendValue(btn)}
                  >
                    {btn}
                  </button>
                )
              )}
              <button 
                key="clear" // Added key for good practice
                className="calc-btn calc-btn-clear" 
                onClick={clearInput}
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}