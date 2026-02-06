import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../hooks/useAuth.js';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/animals', label: 'Our Animals' },
  { to: '/adopt', label: 'Adopt' },
  { to: '/donate', label: 'Donate' },
  { to: '/volunteer', label: 'Volunteer' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="bg-primary text-secondary shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2 text-lg font-bold tracking-wide">
          <img
            src="/logo.png"
            alt="Shree's Animal Rescue Nepal logo"
            className="h-10 w-10 rounded-full object-cover"
          />
          <span className="hidden sm:inline-block">Shree’s Animal Rescue Nepal</span>
          <span className="sm:hidden">Animal Welfare</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold uppercase tracking-wide">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `transition-colors hover:text-accent ${isActive ? 'text-accent' : 'text-secondary'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          {isAuthenticated ? (
            <>
              {user?.role === 'admin' && (
                <NavLink
                  to="/admin"
                  className={({ isActive }) =>
                    `rounded-full border border-secondary px-3 py-1 transition hover:bg-secondary hover:text-primary ${
                      isActive ? 'bg-secondary text-primary' : ''
                    }`
                  }
                >
                  Dashboard
                </NavLink>
              )}
            </>
          ) : (
            <NavLink
              to="/login"
              className="rounded-full border border-secondary px-3 py-1 transition hover:bg-secondary hover:text-primary"
            >
              Admin
            </NavLink>
          )}
        </nav>
        <button
          type="button"
          onClick={toggleMenu}
          className="inline-flex items-center rounded-md p-2 text-secondary transition hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-secondary lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </div>
      {menuOpen && (
        <div className="lg:hidden bg-primary/95 backdrop-blur">
          <nav className="container mx-auto flex flex-col gap-2 px-4 py-4 text-sm font-semibold uppercase tracking-wide">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 transition-colors hover:bg-secondary/10 ${
                    isActive ? 'bg-secondary text-primary' : 'text-secondary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <>
                {user?.role === 'admin' && (
                  <NavLink
                    to="/admin"
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `rounded-md px-3 py-2 transition ${
                        isActive ? 'bg-secondary text-primary' : 'text-secondary'
                      }`
                    }
                  >
                    Dashboard
                  </NavLink>
                )}
              </>
            ) : (
              <NavLink
                to="/login"
                onClick={closeMenu}
                className="rounded-md px-3 py-2 text-secondary transition hover:bg-secondary/10"
              >
                Admin
              </NavLink>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;

