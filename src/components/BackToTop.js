import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowUp } from 'react-icons/fa';
import { useScrollPast } from '../hooks/useScrollPast';

export default function BackToTop() {
  const show = useScrollPast(400);

  const scrollUp = () =>
    window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          onClick={scrollUp}
          className="fixed bottom-6 right-5 z-[1030] flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-glow shadow-lg ring-2 ring-white/30 hover:scale-105 dark:ring-slate-900/40"
        >
          <FaArrowUp className="text-lg" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
