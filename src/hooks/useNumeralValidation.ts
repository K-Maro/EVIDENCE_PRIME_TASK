import React from "react";
import { MAX_NUMERAL_VALUE } from "../cistercian/numeralLayout";

export function useNumeralValidation(initialValue: number) {
  const [inputText, setInputText] = React.useState(String(initialValue));
  const [value, setValue] = React.useState<number | null>(initialValue);
  const [validationMessage, setValidationMessage] = React.useState("");

  const handleInputChange = (next: string) => {
    setInputText(next);

    const trimmed = next.trim();
    if (trimmed === "") {
      setValidationMessage("");
      setValue(null);
      return;
    }

    const parsed = Number(trimmed);

    if (isNaN(parsed)) {
      setValidationMessage("Please enter a natural number (1–9999).");
      return;
    }

    if (parsed < 1) {
      setValidationMessage("Number must be ≥ 1.");
      return;
    }

    if (parsed > MAX_NUMERAL_VALUE) {
      setValidationMessage("Number must be ≤ 9999.");
      return;
    }

    setValidationMessage("");
    setValue(parsed);
  };

  const hasValidValue = validationMessage === "" && value !== null;

  return {
    inputText,
    value,
    validationMessage,
    hasValidValue,
    handleInputChange,
  };
}
