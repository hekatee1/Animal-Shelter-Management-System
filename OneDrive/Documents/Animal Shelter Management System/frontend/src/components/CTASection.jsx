import { Link } from 'react-router-dom';

const CTASection = () => (
  <section className="relative mx-4 mt-16 overflow-hidden rounded-3xl bg-primary text-secondary shadow-xl sm:mx-6 lg:mx-8">
    <div className="absolute inset-0 opacity-10">
      <div className="h-full w-full bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.6),_transparent_70%)]" />
    </div>
    <div className="relative grid gap-10 px-8 py-12 md:grid-cols-2 md:items-center md:px-12 lg:px-16">
      <div>
        <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Every Rescue Needs a Hero</h2>
        <p className="mt-3 text-sm text-secondary/80 sm:text-base">
          With your help we can rescue more animals, fund life-saving treatments, and find loving homes for each furry
          friend.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-4 justify-end">
        <Link
          to="/volunteer"
          className="inline-flex items-center justify-center rounded-full border border-secondary px-6 py-3 text-sm font-semibold uppercase tracking-wide text-secondary transition hover:bg-secondary hover:text-primary"
        >
          Volunteer
        </Link>
        <Link
          to="/donate"
          className="inline-flex items-center justify-center rounded-full bg-secondary px-6 py-3 text-sm font-semibold uppercase tracking-wide text-primary transition hover:bg-slate-100"
        >
          Donate
        </Link>
      </div>
    </div>
  </section>
);

export default CTASection;

