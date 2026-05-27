import { motion } from 'framer-motion';
import { testimonials } from '../data/testimonials';
import StarRating from './StarRating';

export default function TestimonialsSection() {
  return (
    <section className="py-14">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10 text-center"
      >
        <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-700 dark:bg-primary-950 dark:text-primary-300">
          Loved by shoppers
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
          Testimonials that feel real
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
          Polished microcopy, premium cards, and motion that sells the story—
          without overwhelming the experience.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900/70"
          >
            <StarRating value={t.rating} />
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <img
                src={t.avatar}
                alt=""
                className="h-11 w-11 rounded-full object-cover ring-2 ring-primary-200 dark:ring-primary-900"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t.name}
                </p>
                <p className="text-xs text-slate-500">{t.role}</p>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
