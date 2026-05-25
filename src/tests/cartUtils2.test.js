// utils/cartUtils.test.js
import { describe, it, expect } from "vitest";
import { calculateTotal, applyDiscount } from "../utils/cartUtils2";

describe("calculateTotal", () => {
  it("returns 0 for an empty cart", () => {
    expect(calculateTotal([])).toBe(0);
  });

  it("calculates total for single item", () => {
    const items = [{ price: 50, quantity: 2 }];
    expect(calculateTotal(items)).toBe(100);
  });

  it("calculates total for multiple items", () => {
    const items = [
      { price: 30, quantity: 1 },
      { price: 20, quantity: 3 },
    ];
    expect(calculateTotal(items)).toBe(90);
  });
});

describe("applyDiscount", () => {
  it("applies 10% discount correctly", () => {
    expect(applyDiscount(100, 10)).toBe(90);
  });

  it("returns full price for 0% discount", () => {
    expect(applyDiscount(200, 0)).toBe(200);
  });
});