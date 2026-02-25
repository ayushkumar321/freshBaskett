import { useState } from 'react';
import Hero from '../components/Hero';
import CategoryGrid from '../components/CategoryGrid';
import ProductGrid from '../components/ProductGrid';

export default function HomePage() {
  const [category, setCategory] = useState(null);

  return (
    <main>
      <Hero />
      <section className="section pb-14">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-100">
              Explore groceries & essentials
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Browse by category and quickly fill your basket with everyday
              items.
            </p>
          </div>
        </header>
        <CategoryGrid activeCategory={category} onSelect={setCategory} />
        <ProductGrid category={category} />
      </section>
    </main>
  );
}
