import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CheckoutPage from './pages/CheckoutPage';
import { CartProvider } from './hooks/useCart';

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar onToggleCart={() => setCartOpen(true)} />
        <div className="flex-1 pb-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route
              path="*"
              element={
                <main className="section py-10">
                  <h1 className="text-base font-semibold text-slate-100">
                    Page not found
                  </h1>
                  <p className="mt-1 text-xs text-slate-400">
                    This is a small demo app – try the Home or Shop pages from
                    the navigation.
                  </p>
                </main>
              }
            />
          </Routes>
        </div>
        <Footer />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </CartProvider>
  );
}
