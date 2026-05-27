import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { SectionHeading } from './ProductGrid';
import { Link } from 'react-router-dom';

export default function TrendingSlider({ products }) {
  const list = products?.slice(0, 10) || [];

  return (
    <section className="py-10">
      <SectionHeading
        kicker="Motion carousel"
        title="Trending right now"
        subtitle="A horizontal runway of momentum picks—swipe or scroll to explore."
        action={
          <Link
            to="/products?sort=rating"
            className="text-sm font-semibold text-primary-600 hover:text-primary-500 dark:text-primary-400"
          >
            View all →
          </Link>
        }
      />

      <div className="slider-scroll -mx-2 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-2 px-2">
        {list.map((p, i) => (
          <motion.div
            key={p.id}
            className="w-[min(100%,280px)] shrink-0 snap-start"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
          >
            <ProductCard product={p} index={i} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
