// src/components/layout/Header.jsx
// Pure presentational layout component. No logic here.
// Receives cart state as props, never imports useCart directly.

/**
 * @param {{ itemCount: number, onCartOpen: () => void }} props
 */
export function Header({ itemCount, onCartOpen }) {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-sm border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="text-xl font-bold tracking-tight text-stone-900">
          shopwise
        </a>

        {/* Nav */}
        <nav aria-label="Main navigation" className="hidden sm:flex gap-6 text-sm text-stone-500">
          <a href="#" className="hover:text-stone-900 transition-colors">Shop</a>
          <a href="#" className="hover:text-stone-900 transition-colors">About</a>
        </nav>

        {/* Cart button */}
        <button
          onClick={onCartOpen}
          aria-label={`Open cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`}
          className="relative p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors"
        >
          {/* Cart icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.98-7.2l-1.286-.13a23.926 23.926 0 00-14.17.41l-1.13.43m3.388 6.49L5.106 5.272M7.5 14.25l1.5 6M16.5 14.25l-1.5 6"
            />
          </svg>

          {/* Badge — only show when cart is not empty */}
          {itemCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 w-5 h-5 bg-stone-900 text-white text-xs font-bold rounded-full flex items-center justify-center"
            >
              {itemCount > 99 ? "99+" : itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
