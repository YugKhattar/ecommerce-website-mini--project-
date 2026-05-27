import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm uppercase tracking-wider text-primary-600">404 error</p>
      <h1 className="mt-2 font-display text-4xl font-bold">Page not found</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="btn btn-primary mt-5">Go Home</Link>
    </section>
  );
}

