import { useCart } from '../hooks/useCart';

export default function CheckoutPage() {
  const { items, summary } = useCart();

  return (
    <main className="section py-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <section>
          <h1 className="text-base font-semibold text-slate-100">
            Checkout (frontend only)
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            This is a read-only preview of your order. Backend, payment, and
            address flows will be added later.
          </p>

          <div className="mt-5 space-y-3 text-xs">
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
                    {item.unit}
                  </p>
                </div>
                <div className="text-right text-[0.75rem]">
                  <p className="text-slate-300">Qty {item.qty}</p>
                  <p className="mt-1 font-semibold text-emerald-400">
                    ₹{(item.price * item.qty).toFixed(2)}
                  </p>
                </div>
              </article>
            ))}
            {items.length === 0 && (
              <p className="mt-6 text-[0.75rem] text-slate-500">
                Your basket is empty. Add some items from the Home or Shop pages
                to preview an order here.
              </p>
            )}
          </div>
        </section>

        <aside className="space-y-4">
          <div className="glass-panel rounded-2xl p-4 text-xs">
            <h2 className="text-[0.85rem] font-semibold text-slate-100">
              Order summary
            </h2>
            <dl className="mt-3 space-y-2 text-[0.75rem] text-slate-300">
              <div className="flex items-center justify-between">
                <dt>Subtotal</dt>
                <dd>₹{summary.subtotal.toFixed(2)}</dd>
              </div>
              <div className="flex items-center justify-between text-slate-500">
                <dt>Estimated tax</dt>
                <dd>₹0.00</dd>
              </div>
              <div className="flex items-center justify-between text-slate-500">
                <dt>Delivery</dt>
                <dd>₹0.00</dd>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-slate-800 pt-2 text-[0.8rem] font-semibold text-slate-100">
                <dt>Total (demo)</dt>
                <dd>₹{summary.subtotal.toFixed(2)}</dd>
              </div>
            </dl>
            <button
              type="button"
              className="mt-4 w-full cursor-not-allowed rounded-full bg-slate-800 px-4 py-2 text-[0.8rem] font-semibold text-slate-500"
            >
              Confirm order (disabled in demo)
            </button>
            <p className="mt-2 text-[0.7rem] text-slate-500">
              When we add the backend, this will turn into a real checkout
              experience with address, timeslots, and payment.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
