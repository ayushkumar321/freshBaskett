import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

export default function Navbar({ onToggleCart }) {
  const { summary } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl">
      <nav className="section flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500 text-xl">
            🧺
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-slate-100">
              FreshBasket
            </span>
            <span className="text-xs text-slate-400">
              Groceries in 30 minutes
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-6 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hidden sm:inline-block transition hover:text-emerald-400 ${
                isActive ? 'text-emerald-400' : 'text-slate-300'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) =>
              `hidden sm:inline-block transition hover:text-emerald-400 ${
                isActive ? 'text-emerald-400' : 'text-slate-300'
              }`
            }
          >
            Shop
          </NavLink>

          <button
            type="button"
            onClick={onToggleCart}
            className="relative inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-200 shadow-sm shadow-emerald-500/20 transition hover:border-emerald-400 hover:bg-emerald-500/20"
          >
            <span className="text-lg">🛒</span>
            <span>Cart</span>
            {summary.count > 0 && (
              <span className="ml-1 flex h-5 min-w-[1.5rem] items-center justify-center rounded-full bg-emerald-500 px-1 text-[0.7rem] font-semibold text-slate-950">
                {summary.count}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
