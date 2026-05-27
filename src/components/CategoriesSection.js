import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const gradients = [
  'from-emerald-500/90 to-teal-600/90',
  'from-fuchsia-500/90 to-purple-700/90',
  'from-sky-500/90 to-blue-700/90',
  'from-orange-400/90 to-rose-600/90',
];

export default function CategoriesSection({ categories }) {
  const safe = categories?.length ? categories : [];

  return (
    <section className="py-6">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8"
      >
        <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Shop by category
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Jump straight into the aisles you care about—styled like premium
          storefront chips.
        </p>
      </motion.div>

      <div className="flex flex-wrap gap-3 md:gap-4">
        {safe.map((cat, idx) => (
          <motion.div
            key={cat}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            whileHover={{ y: -3 }}
          >
            <Link
              to={`/products?category=${encodeURIComponent(cat)}`}
              className={`inline-flex min-w-[140px] flex-1 items-center justify-center rounded-2xl bg-gradient-to-br px-5 py-4 text-center text-sm font-semibold capitalize text-white shadow-lg ring-1 ring-white/10 ${gradients[idx % gradients.length]}`}
            >
              {cat.replace(/'/g, ' ')}
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
