import { useState } from 'react';
import CategoryGrid from '../components/CategoryGrid';
import ProductGrid from '../components/ProductGrid';

export default function ProductsPage() {
  const [category, setCategory] = useState(null);

  return (
    <main className="section py-10">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-base font-semibold text-slate-100">
            Shop all groceries
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Mix and match from fruits, veggies, dairy, bakery, and household
            goods.
          </p>
        </div>
      </header>
      <CategoryGrid activeCategory={category} onSelect={setCategory} />
      <ProductGrid category={category} />
    </main>
  );
}
