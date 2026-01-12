import React from "react";
import { CistercianNumeral } from "./components/CistercianNumeral";
import { useExportSvg } from "./hooks/useExportSvg";
import { useNumeralValidation } from "./hooks/useNumeralValidation";

export default function CistercianNumeralGenerator() {
  const { inputText, value, validationMessage, hasValidValue, handleInputChange } =
    useNumeralValidation(1992);
  const previewRef = React.useRef<HTMLDivElement>(null);
  const exportValue = value ?? 1;
  const { handleExport } = useExportSvg(previewRef, exportValue);

  return (
    <div className="app-card">
      <h2>Cistercian Numeral Generator (1–9999)</h2>

      <input
        className="input"
        id="numeral-input"
        aria-label="Enter a number between 1 and 9999"
        value={inputText}
        onChange={(e) => handleInputChange(e.target.value)}
        placeholder="Type a number (1–9999)"
        inputMode="numeric"
      />

      {validationMessage && <div className="error">{validationMessage}</div>}

      <div ref={previewRef} className="preview">
        {value === null ? (
          <span className="preview-placeholder">Enter a number</span>
        ) : (
          <CistercianNumeral value={value} strokeWidth={3} />
        )}
      </div>

      <button
        type="button"
        onClick={handleExport}
        disabled={!hasValidValue}
        className="btn btn-primary"
      >
        Download SVG
      </button>
    </div>
  );
}
