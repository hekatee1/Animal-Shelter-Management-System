import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-primary text-secondary">
      <div className="container mx-auto grid gap-10 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <h3 className="text-xl font-bold uppercase tracking-wide">Shree’s Animal Rescue Nepal</h3>
          <p className="mt-3 text-sm leading-relaxed text-secondary/80">
            Rescuing, treating, and rehabilitating street animals across Kathmandu. Together we can give every street
            animal a second chance.
          </p>
        </div>
        <div>
          <h4 className="text-lg font-semibold uppercase tracking-wide">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-secondary/80">
            <li>
              <Link to="/adopt" className="transition hover:text-secondary">
                Adopt a Friend
              </Link>
            </li>
            <li>
              <Link to="/donate" className="transition hover:text-secondary">
                Donate
              </Link>
            </li>
            <li>
              <Link to="/volunteer" className="transition hover:text-secondary">
                Become a Volunteer
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-secondary">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold uppercase tracking-wide">Visit Us</h4>
          <p className="mt-3 text-sm text-secondary/80">
            Kathmandu, Nepal
            <br />
            Phone: +977 9851242584
          </p>
          <div className="mt-4 flex gap-3 text-secondary/80">
            <a href="https://www.facebook.com/animalsinnepal/" className="transition hover:text-secondary">
              Facebook
            </a>
            <a
              href="https://www.instagram.com/shreejana_thakuri_/?hl=en"
              className="transition hover:text-secondary"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-secondary/20">
        <div className="container mx-auto px-4 py-4 text-center text-xs text-secondary/70 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Shree’s Animal Rescue Nepal. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

