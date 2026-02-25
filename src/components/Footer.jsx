export default function Footer() {
  return (
    <footer className="border-t border-slate-800/60 bg-slate-950/80">
      <div className="section flex flex-col items-center justify-between gap-3 py-4 text-[0.7rem] text-slate-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} FreshBasket · Demo grocery storefront
        </p>
        <p className="text-[0.7rem] text-slate-500">
          Frontend only for now – backend, auth, and real payments to come
          later.
        </p>
      </div>
    </footer>
  );
}
