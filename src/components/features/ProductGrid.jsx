// src/components/features/ProductGrid.jsx
// Smart(ish) component — uses the useFilters hook and renders the grid.
// Receives onAddToCart from App so it stays decoupled from cart state.

import { useFilters } from "../../hooks/useFilters";
import { CATEGORIES } from "../../data/products";
import { ProductCard } from "./ProductCard";
import { Button } from "../ui/Button";

/**
 * @param {{ products: Product[], onAddToCart: (product) => void }} props
 */
export function ProductGrid({ products, onAddToCart }) {
  const {
    filteredProducts,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    sortBy,
    setSortBy,
    resultCount,
  } = useFilters(products);

  return (
    <section aria-label="Product catalog">
      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        {/* Search */}
        <input
          type="search"
          placeholder="Search products…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search products"
          className="flex-1 px-4 py-2 text-sm border border-stone-200 rounded-lg bg-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-300"
        />

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort products"
          className="px-4 py-2 text-sm border border-stone-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-stone-300"
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 mb-6 flex-wrap" role="group" aria-label="Filter by category">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? "primary" : "ghost"}
            size="sm"
            onClick={() => setActiveCategory(cat)}
            aria-pressed={activeCategory === cat}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </Button>
        ))}
      </div>

      {/* Result count */}
      <p className="text-sm text-stone-400 mb-4" aria-live="polite">
        {resultCount === 0
          ? "No products found"
          : `Showing ${resultCount} product${resultCount === 1 ? "" : "s"}`}
      </p>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          data-testid="product-grid"
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-stone-400">
          <p className="text-4xl mb-3">🔍</p>
          <p className="text-lg font-medium">No products match your search</p>
          <p className="text-sm mt-1">Try a different keyword or category</p>
        </div>
      )}
    </section>
  );
}
