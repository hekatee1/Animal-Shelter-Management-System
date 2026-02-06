import { Link } from 'react-router-dom';
import ownerImage from '../assets/owner1.jpg';

const Hero = () => (
  <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary-dark text-secondary">
    <div className="absolute inset-0 opacity-20">
      <div className="h-full w-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.4),_transparent_70%)]" />
    </div>
    <div className="container relative mx-auto grid gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-28">
      <div className="space-y-6">
        <span className="inline-flex items-center rounded-full border border-secondary/40 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em]">
          Kathmandu • Nepal
        </span>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          Shree's Animal Rescue Nepal <br/><br/>
          <span className="block text-secondary/80" style={{ fontSize: '28px' }}> 
          Rescuing, healing, and rehoming Nepal's most vulnerable animals since 2017</span>
        </h1>
        <p className="text-base leading-relaxed text-secondary/80 sm:text-lg">
          We rescue, treat, and rehabilitate street animals across Kathmandu. Join us to adopt, donate, or volunteer and
          give every animal the love and care they deserve.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/adopt"
            className="inline-flex items-center justify-center rounded-full bg-secondary px-6 py-3 text-sm font-semibold uppercase tracking-wide text-primary transition hover:bg-slate-100"
          >
            Adopt a Friend
          </Link>
          <Link
            to="/donate"
            className="inline-flex items-center justify-center rounded-full border border-secondary px-6 py-3 text-sm font-semibold uppercase tracking-wide text-secondary transition hover:bg-secondary hover:text-primary"
          >
            Donate Now
          </Link>
        </div>
      </div>
      <div className="relative">
        <div className="absolute -left-6 -top-6 hidden h-24 w-24 rounded-3xl border border-secondary/20 lg:block" />
        <div className="absolute -right-6 -bottom-6 hidden h-24 w-24 rounded-3xl border border-secondary/20 lg:block" />
        <div className="relative overflow-hidden rounded-[3rem] border-4 border-secondary/20 shadow-2xl">
          <img src={ownerImage} alt="Rescued dog receiving care" className="h-full w-full object-cover" loading="lazy" />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;

