// src/hooks/useFilters.js
// Custom hook that manages product filtering and sorting state.
// Keeps filter logic out of components — components only bind to the
// values and setters this hook provides.

import { useState, useMemo } from "react";

/**
 * useFilters filters and sorts a product list reactively.
 *
 * @param {Array} products  The full, unfiltered product array
 * @returns {{ filteredProducts, searchQuery, setSearchQuery,
 *             activeCategory, setActiveCategory,
 *             sortBy, setSortBy, resultCount }}
 */
export function useFilters(products) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default"); // "default" | "price-asc" | "price-desc" | "rating"

  // useMemo so we only re-compute when the actual inputs change —
  // not on every render of every component that calls this hook.
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Category filter
    if (activeCategory !== "all") {
      result = result.filter((p) => p.category === activeCategory);
    }

    // 2. Search filter (case-insensitive name match)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q));
    }

    // 3. Sort
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, searchQuery, activeCategory, sortBy]);

  return {
    filteredProducts,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    sortBy,
    setSortBy,
    resultCount: filteredProducts.length,
  };
}
