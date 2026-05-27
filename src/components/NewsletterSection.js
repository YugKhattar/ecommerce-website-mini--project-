import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { FaPaperPlane } from 'react-icons/fa';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    toast.success('Thanks! You are subscribed to ShopVerse drops.');
    setEmail('');
  };

  return (
    <section className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-700 via-primary-600 to-accent-500 px-6 py-12 text-white shadow-glow md:px-12 grain"
      >
        <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="relative mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Join the insider list
          </h2>
          <p className="mt-3 text-white/85">
            Early access to sales, curated drops, and UI experiments—we will
            keep it tasteful.
          </p>
          <form
            onSubmit={submit}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <label className="sr-only" htmlFor="newsletter-email">
              Email
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="form-control flex-1 rounded-2xl border-0 px-4 py-3 text-slate-900 shadow-inner focus:ring-4 focus:ring-white/35"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-900"
            >
              <FaPaperPlane />
              Subscribe
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
