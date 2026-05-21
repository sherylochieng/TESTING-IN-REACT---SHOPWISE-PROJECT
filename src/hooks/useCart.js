// src/hooks/useCart.js
// Custom hook that encapsulates ALL cart business logic.
// Components that use this hook never touch cart state directly —
// they only call the actions this hook exposes.

import { useState, useCallback } from 'react';
import {
  calculateSubtotal,
  calculateDiscount,
  calculateTotal,
  countCartItems,
} from '../utils/cartUtils';

/**
 * useCart manages the shopping cart state.
 *
 * Separation of concerns:
 *   - State lives here (not in a component)
 *   - Calculation logic lives in cartUtils.js (not here)
 *   - UI lives in components (not here)
 */
export function useCart() {
  // Each entry: { id, name, price, image, quantity }
  const [items, setItems] = useState([]);

  /**
   * Add a product to the cart. If it already exists, increment quantity.
   */
  const addItem = useCallback((product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      ];
    });
  }, []);

  /**
   * Decrease quantity by 1. Removes the item if quantity reaches 0.
   */
  const removeItem = useCallback((productId) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  /**
   * Completely remove a cart line regardless of quantity.
   */
  const deleteItem = useCallback((productId) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  /**
   * Empty the cart entirely.
   */
  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  // Derived values — computed from state, never stored separately
  const subtotal = calculateSubtotal(items);
  const DISCOUNT_PERCENT = items.length >= 3 ? 10 : 0; // 10% off for 3+ line items
  const discount = calculateDiscount(subtotal, DISCOUNT_PERCENT);
  const total = calculateTotal(subtotal, DISCOUNT_PERCENT);
  const itemCount = countCartItems(items);

  return {
    // State
    items,
    // Actions
    addItem,
    removeItem,
    deleteItem,
    clearCart,
    // Derived
    subtotal,
    discount,
    discountPercent: DISCOUNT_PERCENT,
    total,
    itemCount,
  };
}
