import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-herbal">404</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-pine">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-[#55524D]">
        The page you&apos;re looking for doesn&apos;t exist. Let&apos;s bring you back to calm ground.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white transition hover:bg-pine-dark"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Return Home
      </Link>
    </div>
  );
}
