import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';

export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-kicker', {
        y: -10,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
      });
      gsap.from('.hero-title', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        delay: 0.1,
        ease: 'power3.out'
      });
      gsap.from('.hero-subtitle', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        delay: 0.2,
        ease: 'power3.out'
      });
      gsap.from('.hero-cta', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: 'power3.out'
      });
      gsap.from('.hero-card', {
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.35,
        ease: 'power3.out',
        stagger: 0.12
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="section pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-center">
        <div>
          <div className="hero-kicker inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[0.7rem] font-medium text-emerald-200">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[0.65rem] text-slate-950">
              ●
            </span>
            <span>Delivering everyday groceries in your area</span>
          </div>

          <h1 className="hero-title mt-5 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-50">
            Groceries and household goods,
            <span className="text-emerald-400"> delivered in minutes.</span>
          </h1>

          <p className="hero-subtitle mt-4 max-w-xl text-sm sm:text-base text-slate-300">
            Fill your basket with fresh produce, dairy, snacks, and home
            essentials. We pick from trusted local stores and deliver when it
            works for you.
          </p>

          <div className="hero-cta mt-6 flex flex-wrap items-center gap-4">
            <Link to="/products" className="btn-primary">
              Start shopping
              <span className="text-lg">→</span>
            </Link>
            <span className="text-xs text-slate-400">
              No login yet – this is a demo storefront using dummy data.
            </span>
          </div>

          <dl className="hero-card mt-8 flex flex-wrap gap-6 text-xs text-slate-300">
            <div>
              <dt className="font-medium text-slate-200">Ultra-fast slots</dt>
              <dd className="mt-1 text-slate-400">
                Same-day delivery for most areas.
              </dd>
            </div>
            <div>
              <dt className="font-medium text-slate-200">Curated quality</dt>
              <dd className="mt-1 text-slate-400">
                Only trusted local suppliers.
              </dd>
            </div>
            <div>
              <dt className="font-medium text-slate-200">Household ready</dt>
              <dd className="mt-1 text-slate-400">
                Groceries plus everyday home essentials.
              </dd>
            </div>
          </dl>
        </div>

        <div className="hero-card relative mx-auto w-full max-w-md">
          <div className="glass-panel relative overflow-hidden rounded-3xl p-4">
            <div className="absolute -left-16 top-12 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl" />
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky-500/10 blur-2xl" />

            <div className="relative flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-emerald-300">
                  Next delivery window
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-50">
                  Today · 5:30 – 6:00 PM
                </p>
              </div>
              <span className="rounded-full bg-slate-900/80 px-3 py-1 text-xs text-slate-200">
                ETA ~ 30 min
              </span>
            </div>

            <div className="relative mt-6 grid grid-cols-3 gap-3 text-xs">
              <div className="glass-panel flex flex-col items-center justify-center rounded-2xl p-3 text-center">
                <span className="text-2xl">🥬</span>
                <p className="mt-2 font-medium text-slate-100">Fresh greens</p>
                <p className="mt-1 text-[0.7rem] text-slate-400">
                  Picked this morning
                </p>
              </div>
              <div className="glass-panel flex flex-col items-center justify-center rounded-2xl p-3 text-center">
                <span className="text-2xl">🥛</span>
                <p className="mt-2 font-medium text-slate-100">Dairy</p>
                <p className="mt-1 text-[0.7rem] text-slate-400">
                  Kept chilled end-to-end
                </p>
              </div>
              <div className="glass-panel flex flex-col items-center justify-center rounded-2xl p-3 text-center">
                <span className="text-2xl">🧽</span>
                <p className="mt-2 font-medium text-slate-100">
                  Home essentials
                </p>
                <p className="mt-1 text-[0.7rem] text-slate-400">
                  Cleaning & laundry
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-2xl bg-slate-950/80 px-4 py-3 text-xs">
              <div>
                <p className="font-medium text-slate-100">Live order preview</p>
                <p className="mt-1 text-slate-400">
                  Add items to your cart to see a summary here.
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[0.7rem] font-semibold text-emerald-300">
                Demo only
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
