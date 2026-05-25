// src/App.jsx
// The composition root — where everything connects.
// App is the ONLY place that calls useCart. It then passes
// cart actions downward as props (prop drilling is fine at this scale).

// import { useState } from "react";
// import { useCart } from "./hooks/useCart";
// import { PRODUCTS } from "./data/products";
// import { Header } from "./components/layout/Header";
// import { ProductGrid } from "./components/features/ProductGrid";
// import { CartDrawer } from "./components/features/CartDrawer";

// export default function App() {
//   const [isCartOpen, setIsCartOpen] = useState(false);

//   const {
//     items,
//     addItem,
//     removeItem,
//     deleteItem,
//     clearCart,
//     subtotal,
//     discount,
//     discountPercent,
//     total,
//     itemCount,
//   } = useCart();

//   return (
//     <div className="min-h-screen bg-stone-50">
//       {/* Global header — passes only what it needs */}
//       <Header
//         itemCount={itemCount}
//         onCartOpen={() => setIsCartOpen(true)}
//       />

//       {/* Main content */}
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
//         {/* Hero text */}
//         <div className="mb-10">
//           <h1 className="text-3xl font-bold text-stone-900 mb-2">
//             Curated Goods
//           </h1>
//           <p className="text-stone-400 text-base">
//             Minimal objects for considered living.
//             {itemCount >= 1 && itemCount < 3 && (
//               <span className="ml-2 text-amber-600">
//                 Add {3 - itemCount} more item{3 - itemCount === 1 ? "" : "s"} to unlock 10% off.
//               </span>
//             )}
//             {itemCount >= 3 && (
//               <span className="ml-2 text-emerald-600">
//                 10% discount applied ✓
//               </span>
//             )}
//           </p>
//         </div>

//         {/* Product grid with filters */}
//         <ProductGrid
//           products={PRODUCTS}
//           onAddToCart={addItem}
//         />
//       </main>

//       {/* Cart drawer — receives everything it needs as props */}
//       <CartDrawer
//         isOpen={isCartOpen}
//         onClose={() => setIsCartOpen(false)}
//         items={items}
//         subtotal={subtotal}
//         discount={discount}
//         discountPercent={discountPercent}
//         total={total}
//         onAddItem={addItem}
//         onRemoveItem={removeItem}
//         onDeleteItem={deleteItem}
//         onClearCart={clearCart}
//       />
//     </div>
//   );
// }

// src/App.jsx
// The composition root — where everything connects.
// React Router handles navigation between pages.

import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useCart } from "./hooks/useCart";
import { PRODUCTS } from "./data/products";
import { Header } from "./components/layout/Header";
import { ProductGrid } from "./components/features/ProductGrid";
import { CartDrawer } from "./components/features/CartDrawer";
import { LoginForm } from "./components/features/LoginForm";
import { SignupForm } from "./components/features/SignupForm";
import { About } from "./pages/About";
import Dashboard from "./pages/Dashboard";
import LoginTest from "./pages/LoginTest";

// ── Pages ─────────────────────────────────────────────────

// Home page — the main shop
function HomePage({ cart }) {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Curated Goods</h1>
        <p className="text-stone-400 text-base">
          Minimal objects for considered living.
          {cart.itemCount >= 1 && cart.itemCount < 3 && (
            <span className="ml-2 text-amber-600">
              Add {3 - cart.itemCount} more item{3 - cart.itemCount === 1 ? "" : "s"} to unlock 10% off.
            </span>
          )}
          {cart.itemCount >= 3 && (
            <span className="ml-2 text-emerald-600">10% discount applied ✓</span>
          )}
        </p>
      </div>
      <ProductGrid products={PRODUCTS} onAddToCart={cart.addItem} />
    </main>
  );
}

// Auth page — toggles between login and signup
function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <main className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white border border-stone-100 rounded-2xl p-8 shadow-sm">
        {isLogin ? (
          <LoginForm onSwitchToSignup={() => setIsLogin(false)} />
        ) : (
          <SignupForm onSwitchToLogin={() => setIsLogin(true)} />
        )}
      </div>
    </main>
  );
}

// ── App ───────────────────────────────────────────────────

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cart = useCart();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-stone-50">
        {/* Header with nav links */}
        <Header
          itemCount={cart.itemCount}
          onCartOpen={() => setIsCartOpen(true)}
        />

        {/* Simple nav bar */}
        <nav className="bg-white border-b border-stone-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center gap-6 text-sm text-stone-500">
            <Link to="/" className="hover:text-stone-900 transition-colors">Shop</Link>
            <Link to="/about" className="hover:text-stone-900 transition-colors">About</Link>
            <Link to="/auth" className="hover:text-stone-900 transition-colors">Login / Sign up</Link>
            <Link to="/dashboard" className="hover:text-stone-900 transition-colors">Dashboard</Link>
            <Link to="/loginTest" className="hover:text-stone-900 transition-colors">Login Test</Link>
          </div>
        </nav>

        {/* Page routes */}
        <Routes>
          <Route path="/" element={<HomePage cart={cart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/loginTest" element={<LoginTest />} />

        </Routes>

        {/* Cart drawer — available on all pages */}
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cart.items}
          subtotal={cart.subtotal}
          discount={cart.discount}
          discountPercent={cart.discountPercent}
          total={cart.total}
          onAddItem={cart.addItem}
          onRemoveItem={cart.removeItem}
          onDeleteItem={cart.deleteItem}
          onClearCart={cart.clearCart}
        />


      </div>
    </BrowserRouter>
  );
}
