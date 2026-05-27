import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { formatInr } from '../utils/formatPrice';

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-primary-900 to-accent-600 px-6 py-16 text-white shadow-glow md:px-14 md:py-20 grain">
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-primary-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-accent-500/25 blur-3xl" />

      <div className="relative grid items-center gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/80 ring-1 ring-white/15 backdrop-blur">
            Prime picks · Curated daily
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
            Everything you love,
            <span className="block bg-gradient-to-r from-amber-200 to-orange-100 bg-clip-text text-transparent">
              delivered with style.
            </span>
          </h1>
          <p className="mt-5 max-w-lg text-base text-white/80 md:text-lg">
            Discover trending electronics, fashion essentials, and lifestyle
            upgrades—powered by a refined storefront experience inspired by the
            world&apos;s best marketplaces.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-2xl bg-white px-7 py-3 text-sm font-bold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100"
            >
              Shop bestsellers
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center rounded-2xl border border-white/25 bg-white/5 px-7 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              Why ShopVerse
            </Link>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-6 text-sm">
            <div>
              <dt className="text-white/60">Delivery vibe</dt>
              <dd className="font-semibold">Express-ready UI</dd>
            </div>
            <div>
              <dt className="text-white/60">Secure checkout</dt>
              <dd className="font-semibold">Trusted flow</dd>
            </div>
            <div>
              <dt className="text-white/60">Wishlists</dt>
              <dd className="font-semibold">Heart-synced</dd>
            </div>
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="relative mx-auto max-w-md lg:max-w-none"
        >
          <div className="animate-float rounded-[2rem] bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur-md">
            <div className="rounded-3xl bg-gradient-to-br from-white to-slate-100 p-6 text-slate-900 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-bold text-primary-700">
                  Trending now
                </span>
                <span className="text-xs font-medium text-slate-500">
                  Live catalog
                </span>
              </div>
              <div className="mt-6 grid gap-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 rounded-2xl bg-slate-50 p-3 shadow-inner"
                  >
                    <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary-500 to-accent-400 opacity-90" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 w-3/5 rounded bg-slate-200" />
                      <div className="h-3 w-2/5 rounded bg-slate-100" />
                    </div>
                    <span className="text-sm font-bold text-primary-700">
                      {formatInr((39 + i * 11) * 83)}
                    </span>
                  </div>
                ))}
              </div>
              <Link
                to="/products"
                className="mt-6 flex w-full items-center justify-center rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Browse full catalog →
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
