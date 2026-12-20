import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="bg-canvas text-ink min-h-screen flex items-center justify-center px-4 text-center">
      <div className="space-y-5 max-w-md">
        <p className="text-xs uppercase tracking-[0.28em] text-accent">404</p>
        <h1 className="font-display text-5xl">Page Not Found</h1>
        <p className="text-sm text-subtle">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-block px-7 py-3 bg-accent text-on-accent text-xs font-semibold uppercase tracking-[0.18em]"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
