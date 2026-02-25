import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { categories } from '../data/products';

export default function CategoryGrid({ activeCategory, onSelect }) {
  const listRef = useRef(null);

  useEffect(() => {
    if (!listRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.category-chip', {
        y: 10,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        stagger: 0.06
      });
    }, listRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={listRef} className="mt-2 flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onSelect(null)}
        className={`category-chip inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition ${
          activeCategory === null
            ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
            : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-500'
        }`}
      >
        <span>⭐</span>
        <span>All items</span>
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onSelect(cat.id)}
          className={`category-chip inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition ${
            activeCategory === cat.id
              ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
              : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-500'
          }`}
        >
          <span>{cat.emoji}</span>
          <span>{cat.name}</span>
        </button>
      ))}
    </div>
  );
}
