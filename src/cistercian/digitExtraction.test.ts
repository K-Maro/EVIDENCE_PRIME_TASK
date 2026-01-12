import { describe, it, expect } from "vitest";
import { splitIntoPlaces, clampToNumeralRange } from "./digitExtraction";
import { MAX_NUMERAL_VALUE, MIN_NUMERAL_VALUE } from "./numeralLayout";

describe("digitExtraction", () => {
  it("splits into ones/tens/hundreds/thousands", () => {
    expect(splitIntoPlaces(1992)).toEqual({
      ones: 2,
      tens: 9,
      hundreds: 9,
      thousands: 1,
    });
  });

  it("clamps to range", () => {
    expect(clampToNumeralRange(-5)).toBe(MIN_NUMERAL_VALUE);
    expect(clampToNumeralRange(MAX_NUMERAL_VALUE + 100)).toBe(MAX_NUMERAL_VALUE);
  });
});
