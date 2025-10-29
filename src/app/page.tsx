"use client";

import { useState } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num: string) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay("0.");
      setNewNumber(false);
    } else if (!display.includes(".")) {
      setDisplay(`${display}.`);
    }
  };

  const handleOperation = (op: string) => {
    const current = Number.parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(current);
    } else if (operation) {
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return a / b;
      default:
        return b;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const current = Number.parseFloat(display);
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const Button = ({
    value,
    onClick,
    className = "",
  }: {
    value: string;
    onClick: () => void;
    className?: string;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className={`h-16 rounded-lg font-semibold text-lg transition-all hover:opacity-80 active:scale-95 ${className}`}
    >
      {value}
    </button>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 p-4">
      <div className="w-full max-w-sm bg-gray-950 rounded-2xl shadow-2xl p-6">
        <div className="mb-6 bg-gray-900 rounded-xl p-6 text-right">
          <div className="text-gray-500 text-sm mb-1 h-6">
            {previousValue !== null && operation
              ? `${previousValue} ${operation}`
              : ""}
          </div>
          <div className="text-white text-4xl font-bold truncate">
            {display}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <Button
            value="C"
            onClick={handleClear}
            className="col-span-2 bg-red-600 text-white"
          />
          <Button
            value="/"
            onClick={() => handleOperation("/")}
            className="bg-orange-600 text-white"
          />
          <Button
            value="*"
            onClick={() => handleOperation("*")}
            className="bg-orange-600 text-white"
          />

          <Button
            value="7"
            onClick={() => handleNumber("7")}
            className="bg-gray-700 text-white"
          />
          <Button
            value="8"
            onClick={() => handleNumber("8")}
            className="bg-gray-700 text-white"
          />
          <Button
            value="9"
            onClick={() => handleNumber("9")}
            className="bg-gray-700 text-white"
          />
          <Button
            value="-"
            onClick={() => handleOperation("-")}
            className="bg-orange-600 text-white"
          />

          <Button
            value="4"
            onClick={() => handleNumber("4")}
            className="bg-gray-700 text-white"
          />
          <Button
            value="5"
            onClick={() => handleNumber("5")}
            className="bg-gray-700 text-white"
          />
          <Button
            value="6"
            onClick={() => handleNumber("6")}
            className="bg-gray-700 text-white"
          />
          <Button
            value="+"
            onClick={() => handleOperation("+")}
            className="bg-orange-600 text-white"
          />

          <Button
            value="1"
            onClick={() => handleNumber("1")}
            className="bg-gray-700 text-white"
          />
          <Button
            value="2"
            onClick={() => handleNumber("2")}
            className="bg-gray-700 text-white"
          />
          <Button
            value="3"
            onClick={() => handleNumber("3")}
            className="bg-gray-700 text-white"
          />
          <Button
            value="="
            onClick={handleEquals}
            className="row-span-2 bg-green-600 text-white"
          />

          <Button
            value="0"
            onClick={() => handleNumber("0")}
            className="col-span-2 bg-gray-700 text-white"
          />
          <Button
            value="."
            onClick={handleDecimal}
            className="bg-gray-700 text-white"
          />
        </div>
      </div>
    </div>
  );
}
