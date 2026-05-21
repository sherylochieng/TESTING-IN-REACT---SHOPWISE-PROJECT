// src/components/features/CartDrawer.jsx
// Slide-in cart panel. Receives all cart data and actions as props —
// it does NOT call useCart itself. This keeps it purely presentational
// and very easy to test: just pass in mock props.

import { Button } from "../ui/Button";
import { formatPrice } from "../../utils/cartUtils";

/**
 * @param {{
 *   isOpen: boolean,
 *   onClose: () => void,
 *   items: CartItem[],
 *   subtotal: number,
 *   discount: number,
 *   discountPercent: number,
 *   total: number,
 *   onAddItem: (product) => void,
 *   onRemoveItem: (id) => void,
 *   onDeleteItem: (id) => void,
 *   onClearCart: () => void,
 * }} props
 */
export function CartDrawer({
  isOpen,
  onClose,
  items,
  subtotal,
  discount,
  discountPercent,
  total,
  onAddItem,
  onRemoveItem,
  onDeleteItem,
  onClearCart,
}) {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Drawer panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
          <h2 className="font-semibold text-stone-900">
            Cart{" "}
            {items.length > 0 && (
              <span className="text-stone-400 font-normal text-sm">
                ({items.length} {items.length === 1 ? "item" : "items"})
              </span>
            )}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="text-stone-400 hover:text-stone-600 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="text-center py-16 text-stone-400">
              <p className="text-4xl mb-3">🛒</p>
              <p className="font-medium">Your cart is empty</p>
              <p className="text-sm mt-1">Add something to get started</p>
            </div>
          ) : (
            <ul className="space-y-4" aria-label="Cart items">
              {items.map((item) => (
                <li
                  key={item.id}
                  data-testid={`cart-item-${item.id}`}
                  className="flex gap-3"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg bg-stone-50 flex-shrink-0"
                  />

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-stone-900 truncate">
                      {item.name}
                    </p>
                    <p className="text-sm text-stone-500">
                      {formatPrice(item.price)}
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-6 h-6 rounded-full border border-stone-200 text-stone-600 text-sm flex items-center justify-center hover:bg-stone-100"
                      >
                        −
                      </button>
                      <span
                        className="text-sm font-medium w-4 text-center"
                        aria-label={`Quantity: ${item.quantity}`}
                      >
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onAddItem(item)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-6 h-6 rounded-full border border-stone-200 text-stone-600 text-sm flex items-center justify-center hover:bg-stone-100"
                      >
                        +
                      </button>

                      <button
                        onClick={() => onDeleteItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="ml-auto text-xs text-red-400 hover:text-red-600 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer — only show when cart has items */}
        {items.length > 0 && (
          <div className="border-t border-stone-100 px-5 py-4 space-y-3">
            {/* Price breakdown */}
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-stone-500">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Discount ({discountPercent}%)</span>
                  <span>− {formatPrice(discount)}</span>
                </div>
              )}

              <div className="flex justify-between font-semibold text-stone-900 pt-1 border-t border-stone-100">
                <span>Total</span>
                <span data-testid="cart-total">{formatPrice(total)}</span>
              </div>
            </div>

            {discount > 0 && (
              <p className="text-xs text-emerald-600 text-center">
                🎉 You saved {formatPrice(discount)} with the 3-item discount!
              </p>
            )}

            {/* Actions */}
            <Button variant="primary" size="lg" className="w-full">
              Checkout
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearCart}
              className="w-full text-stone-400"
            >
              Clear cart
            </Button>
          </div>
        )}
      </aside>
    </>
  );
}
