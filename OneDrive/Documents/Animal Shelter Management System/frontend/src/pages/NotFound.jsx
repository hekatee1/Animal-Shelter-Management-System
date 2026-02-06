import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="container mx-auto flex flex-col items-center justify-center gap-6 px-4 py-32 text-center sm:px-6 lg:px-8">
    <span className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">404</span>
    <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">Page not found</h1>
    <p className="max-w-md text-sm text-slate-600">
      The page you’re looking for might have been removed or is temporarily unavailable. Let’s get you back to the
      animals.
    </p>
    <Link
      to="/"
      className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-wide text-secondary transition hover:bg-primary-dark"
    >
      Back to Home
    </Link>
  </div>
);

export default NotFound;

