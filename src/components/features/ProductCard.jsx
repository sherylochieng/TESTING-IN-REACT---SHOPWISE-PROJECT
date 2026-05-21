// src/components/features/ProductCard.jsx
// Displays a single product. Receives product data and an onAddToCart
// callback via props — it does NOT touch cart state directly.
// This makes it easy to test in isolation.

import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { formatPrice } from "../../utils/cartUtils";

/**
 * @param {{ product: Product, onAddToCart: (product) => void }} props
 */
export function ProductCard({ product, onAddToCart }) {
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <article
      data-testid={`product-card-${product.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-stone-100 hover:border-stone-200 hover:shadow-md transition-all duration-200"
    >
      {/* Product image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-50">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
            isOutOfStock ? "opacity-50 grayscale" : ""
          }`}
        />
        {/* Stock badges */}
        <div className="absolute top-3 left-3">
          {isOutOfStock && <Badge variant="danger">Out of stock</Badge>}
          {isLowStock && <Badge variant="warning">Only {product.stock} left</Badge>}
        </div>
        {/* Category badge */}
        <div className="absolute top-3 right-3">
          <Badge variant="default">{product.category}</Badge>
        </div>
      </div>

      {/* Product info */}
      <div className="p-4 flex flex-col gap-3">
        {/* Name + rating */}
        <div>
          <h3 className="font-semibold text-stone-900 leading-snug">{product.name}</h3>
          <p className="text-xs text-stone-400 mt-1 line-clamp-2">{product.description}</p>
        </div>

        {/* Price row */}
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-stone-900">
            {formatPrice(product.price)}
          </span>
          <span className="text-xs text-stone-400" aria-label={`Rating: ${product.rating} out of 5`}>
            ★ {product.rating}
          </span>
        </div>

        {/* CTA */}
        <Button
          variant={isOutOfStock ? "secondary" : "primary"}
          size="md"
          disabled={isOutOfStock}
          onClick={() => onAddToCart(product)}
          className="w-full"
          data-testid={`add-to-cart-${product.id}`}
          aria-label={`Add ${product.name} to cart`}
        >
          {isOutOfStock ? "Out of Stock" : "Add to Cart"}
        </Button>
      </div>
    </article>
  );
}
