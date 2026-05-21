// src/utils/cartUtils.js
// Pure utility functions — no React, no side effects.
// This is exactly the kind of code you write unit tests for first.

/**
 * Calculate the subtotal of all cart items.
 * @param {Array<{price: number, quantity: number}>} items
 * @returns {number}
 */
export function calculateSubtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

/**
 * Calculate a discount amount given a subtotal and discount percent.
 * @param {number} subtotal
 * @param {number} discountPercent  e.g. 10 for 10%
 * @returns {number}
 */
export function calculateDiscount(subtotal, discountPercent) {
  if (discountPercent <= 0) return 0;
  return (subtotal * discountPercent) / 100;
}

/**
 * Calculate the final total after discount.
 * @param {number} subtotal
 * @param {number} discountPercent
 * @returns {number}
 */
export function calculateTotal(subtotal, discountPercent = 0) {
  const discount = calculateDiscount(subtotal, discountPercent);
  return subtotal - discount;
}

/**
 * Count total number of items across all cart lines.
 * @param {Array<{quantity: number}>} items
 * @returns {number}
 */
export function countCartItems(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

/**
 * Format a number as a KES or USD price string.
 * @param {number} amount
 * @param {string} currency  "KES" | "USD"
 * @returns {string}
 */
export function formatPrice(amount, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}
