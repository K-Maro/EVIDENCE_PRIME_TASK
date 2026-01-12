import { MAX_NUMERAL_VALUE, MIN_NUMERAL_VALUE } from "./numeralLayout";

export function clampToNumeralRange(value: number): number {
  const asInt = Math.floor(value);
  return Math.max(MIN_NUMERAL_VALUE, Math.min(MAX_NUMERAL_VALUE, asInt));
}

export function splitIntoPlaces(n: number) {
  const value = clampToNumeralRange(n);
  return {
    ones: value % 10,
    tens: Math.floor((value % 100) / 10),
    hundreds: Math.floor((value % 1000) / 100),
    thousands: Math.floor(value / 1000),
  };
}
