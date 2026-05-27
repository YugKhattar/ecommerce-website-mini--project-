export default function About() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="font-display text-4xl font-bold">About ShopVerse</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-300">
        ShopVerse is a modern demo ecommerce frontend inspired by Amazon and Flipkart UX patterns.
      </p>
      <ul className="mt-5 list-disc space-y-2 pl-5 text-slate-600 dark:text-slate-300">
        <li>Built with React functional components and hooks.</li>
        <li>Product data from Fake Store API.</li>
        <li>Responsive, animated, and localStorage powered cart/wishlist.</li>
      </ul>
    </section>
  );
}

