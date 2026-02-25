import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { products as allProducts } from '../data/products';
import { useCart } from '../hooks/useCart';

export default function ProductGrid({ category }) {
  const { addToCart } = useCart();
  const gridRef = useRef(null);

  const products = category
    ? allProducts.filter((p) => p.category === category)
    : allProducts;

  useEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.product-card', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        stagger: 0.06
      });
    }, gridRef);
    return () => ctx.revert();
  }, [category]);

  return (
    <div ref={gridRef} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <article
          key={p.id}
          className="product-card glass-panel flex flex-col overflow-hidden rounded-2xl"
        >
          <div className="relative h-32 overflow-hidden bg-slate-900/80">
            {p.image ? (
              <img
                src={p.image}
                alt={p.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-4xl">
                🛒
              </div>
            )}
            {p.badge && (
              <span className="absolute left-3 top-3 rounded-full bg-slate-950/80 px-2.5 py-1 text-[0.65rem] font-medium text-emerald-200">
                {p.badge}
              </span>
            )}
          </div>
          <div className="flex flex-1 flex-col px-3.5 py-3">
            <h3 className="text-sm font-semibold text-slate-50">{p.name}</h3>
            <p className="mt-1 text-xs text-slate-400">{p.unit}</p>
            <div className="mt-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-emerald-400">
                ₹{p.price.toFixed(2)}
              </p>
              <button
                type="button"
                onClick={() => addToCart(p)}
                className="rounded-full bg-emerald-500/90 px-3 py-1 text-[0.7rem] font-semibold text-slate-950 shadow shadow-emerald-500/40 transition hover:bg-emerald-400"
              >
                Add
              </button>
            </div>
          </div>
        </article>
      ))}
      {products.length === 0 && (
        <div className="col-span-full rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 px-4 py-8 text-center text-sm text-slate-400">
          No items in this category yet. Try switching filters.
        </div>
      )}
    </div>
  );
}
