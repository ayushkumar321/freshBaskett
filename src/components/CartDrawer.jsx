import { useCart } from '../hooks/useCart';
import { Link } from 'react-router-dom';

export default function CartDrawer({ open, onClose }) {
  const { items, summary, updateQty, removeFromCart } = useCart();

  return (
    <div
      className={`fixed inset-y-0 right-0 z-50 flex max-w-full pl-10 transition ${
        open ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div
        className={`fixed inset-0 bg-slate-950/60 transition-opacity ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      <section
        className={`relative ml-auto flex h-full w-full max-w-sm flex-col bg-slate-950/95 shadow-2xl shadow-slate-950/80 ring-1 ring-slate-800 transition-transform ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-100">
              Your basket
            </h2>
            <p className="mt-0.5 text-[0.7rem] text-slate-400">
              {summary.count > 0
                ? `${summary.count} item(s) ready to checkout`
                : 'No items yet. Add groceries from the list.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-700 bg-slate-900/80 p-1 text-xs text-slate-300 hover:border-slate-500"
          >
            ✕
          </button>
        </header>

        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-xs">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-3"
            >
              <div>
                <h3 className="text-[0.8rem] font-semibold text-slate-100">
                  {item.name}
                </h3>
                <p className="mt-1 text-[0.7rem] text-slate-400">
                  ₹{item.price.toFixed(2)} · {item.unit}
                </p>
                <button
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  className="mt-1 text-[0.7rem] text-rose-400 hover:text-rose-300"
                >
                  Remove
                </button>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="inline-flex items-center rounded-full border border-slate-700 bg-slate-950 px-2 py-1">
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    className="px-1 text-[0.75rem] text-slate-300 hover:text-slate-50"
                  >
                    −
                  </button>
                  <span className="px-2 text-[0.75rem] text-slate-100">
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="px-1 text-[0.75rem] text-slate-300 hover:text-slate-50"
                  >
                    +
                  </button>
                </div>
                <p className="text-[0.75rem] font-semibold text-emerald-400">
                  ₹{(item.price * item.qty).toFixed(2)}
                </p>
              </div>
            </article>
          ))}
          {items.length === 0 && (
            <p className="mt-6 text-center text-[0.75rem] text-slate-500">
              Your basket is empty. Add items from the grocery list to see them
              here.
            </p>
          )}
        </div>

        <footer className="border-t border-slate-800 px-4 py-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Subtotal</span>
            <span className="text-sm font-semibold text-emerald-400">
              ₹{summary.subtotal.toFixed(2)}
            </span>
          </div>
          <p className="mt-1 text-[0.7rem] text-slate-500">
            Taxes and delivery fees are for display only in this demo.
          </p>
          <Link
            to="/checkout"
            onClick={onClose}
            className={`mt-3 inline-flex w-full items-center justify-center rounded-full px-4 py-2 text-[0.8rem] font-semibold ${
              items.length === 0
                ? 'cursor-not-allowed bg-slate-800 text-slate-500'
                : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
            }`}
          >
            Go to checkout
          </Link>
        </footer>
      </section>
    </div>
  );
}
