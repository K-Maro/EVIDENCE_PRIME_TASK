import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useNumeralValidation } from "./useNumeralValidation";

describe("useNumeralValidation", () => {
  describe("initial state", () => {
    it("initializes with correct value and input text", () => {
      const { result } = renderHook(() => useNumeralValidation(1992));
      expect(result.current.inputText).toBe("1992");
      expect(result.current.value).toBe(1992);
      expect(result.current.validationMessage).toBe("");
      expect(result.current.hasValidValue).toBe(true);
    });
  });

  describe("valid input", () => {
    it("accepts minimum valid value (1)", () => {
      const { result } = renderHook(() => useNumeralValidation(1));
      act(() => {
        result.current.handleInputChange("1");
      });
      expect(result.current.value).toBe(1);
      expect(result.current.validationMessage).toBe("");
      expect(result.current.hasValidValue).toBe(true);
    });

    it("accepts maximum valid value (9999)", () => {
      const { result } = renderHook(() => useNumeralValidation(1));
      act(() => {
        result.current.handleInputChange("9999");
      });
      expect(result.current.value).toBe(9999);
      expect(result.current.hasValidValue).toBe(true);
    });

    it("accepts mid-range value", () => {
      const { result } = renderHook(() => useNumeralValidation(1));
      act(() => {
        result.current.handleInputChange("5000");
      });
      expect(result.current.value).toBe(5000);
      expect(result.current.hasValidValue).toBe(true);
    });
  });

  describe("invalid input", () => {
    it("rejects non-numeric input", () => {
      const { result } = renderHook(() => useNumeralValidation(1));
      act(() => {
        result.current.handleInputChange("abc");
      });
      expect(result.current.validationMessage).toBe("Please enter a natural number (1–9999).");
      expect(result.current.hasValidValue).toBe(false);
    });

    it("rejects zero", () => {
      const { result } = renderHook(() => useNumeralValidation(1));
      act(() => {
        result.current.handleInputChange("0");
      });
      expect(result.current.validationMessage).toBe("Number must be ≥ 1.");
      expect(result.current.hasValidValue).toBe(false);
    });

    it("rejects numbers above maximum (10000)", () => {
      const { result } = renderHook(() => useNumeralValidation(1));
      act(() => {
        result.current.handleInputChange("10000");
      });
      expect(result.current.validationMessage).toBe("Number must be ≤ 9999.");
      expect(result.current.hasValidValue).toBe(false);
    });
  });

  describe("empty and whitespace input", () => {
    it("handles empty string input", () => {
      const { result } = renderHook(() => useNumeralValidation(1992));

      act(() => {
        result.current.handleInputChange("");
      });

      expect(result.current.validationMessage).toBe("");
      expect(result.current.value).toBeNull();
      expect(result.current.hasValidValue).toBe(false);
    });

    it("trims whitespace", () => {
      const { result } = renderHook(() => useNumeralValidation(1));

      act(() => {
        result.current.handleInputChange("   456   ");
      });

      expect(result.current.value).toBe(456);
      expect(result.current.validationMessage).toBe("");
      expect(result.current.hasValidValue).toBe(true);
    });
  });

  describe("state transitions", () => {
    it("transitions from invalid to valid", () => {
      const { result } = renderHook(() => useNumeralValidation(1));

      act(() => {
        result.current.handleInputChange("abc");
      });
      expect(result.current.hasValidValue).toBe(false);

      act(() => {
        result.current.handleInputChange("100");
      });
      expect(result.current.value).toBe(100);
      expect(result.current.hasValidValue).toBe(true);
    });

    it("transitions from valid to invalid", () => {
      const { result } = renderHook(() => useNumeralValidation(1));

      act(() => {
        result.current.handleInputChange("100");
      });
      expect(result.current.hasValidValue).toBe(true);

      act(() => {
        result.current.handleInputChange("abc");
      });
      expect(result.current.hasValidValue).toBe(false);
    });
  });

  describe("boundary conditions", () => {
    it("rejects value just below minimum (0)", () => {
      const { result } = renderHook(() => useNumeralValidation(1));
      act(() => {
        result.current.handleInputChange("0");
      });
      expect(result.current.hasValidValue).toBe(false);
    });

    it("rejects value just above maximum (10000)", () => {
      const { result } = renderHook(() => useNumeralValidation(1));
      act(() => {
        result.current.handleInputChange("10000");
      });
      expect(result.current.hasValidValue).toBe(false);
    });
  });
});
