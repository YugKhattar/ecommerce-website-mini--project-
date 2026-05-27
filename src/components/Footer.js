export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="container py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-display text-2xl font-bold text-primary-600">ShopVerse</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Premium demo ecommerce frontend with modern UI.
            </p>
          </div>
          <div>
            <h4 className="font-semibold">Customer Support</h4>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">help@shopverse.dev</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">+91 90000 00000</p>
          </div>
          <div>
            <h4 className="font-semibold">Address</h4>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Bengaluru, India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

