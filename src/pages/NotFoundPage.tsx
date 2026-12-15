import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-sm text-violet-400">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 text-slate-400">
        The page you requested could not be found. Let&apos;s get you back to
        the portfolio.
      </p>
      <Link
        to="/#home"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </Link>
    </main>
  );
}

