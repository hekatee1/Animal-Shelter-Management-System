import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

const adminLinks = [
  { to: '/admin', label: 'Overview', exact: true },
  { to: '/admin/animals', label: 'Animals' },
  { to: '/admin/adoptions', label: 'Adoptions' },
  { to: '/admin/donations', label: 'Donations' },
  { to: '/admin/volunteers', label: 'Volunteers' },
  { to: '/admin/content', label: 'Stories' },
  { to: '/admin/messages', label: 'Messages' },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex">
        <aside className="hidden w-64 flex-shrink-0 flex-col bg-primary text-secondary shadow-xl lg:flex">
          <div className="border-b border-secondary/10 px-6 py-6">
            <h1 className="text-lg font-semibold uppercase tracking-wide">Admin Panel</h1>
            <p className="mt-2 text-xs text-secondary/80">{user?.fullName}</p>
          </div>
          <nav className="flex-1 overflow-y-auto px-4 py-6">
            <ul className="space-y-2 text-sm font-semibold uppercase tracking-wide">
              {adminLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.exact}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 transition ${
                        isActive ? 'bg-secondary text-primary' : 'text-secondary/90 hover:bg-primary/70'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="border-t border-secondary/10 px-6 py-4">
             <button
              type="button"
              onClick={logout}
              className="w-full rounded-full border border-secondary px-4 py-2 text-xs font-semibold uppercase tracking-wide transition hover:bg-secondary hover:text-primary"
            >
              Logout
            </button>
          </div>
        </aside>
        <main className="flex-1">
          <div className="sticky top-0 z-10 bg-white shadow-sm lg:hidden">
            <div className="flex items-center justify-between px-4 py-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">Admin Panel</p>
                <p className="text-sm font-semibold text-primary">{user?.fullName}</p>
              </div>
              <button
                type="button"
                onClick={logout}
                className="rounded-full border border-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary transition hover:bg-primary hover:text-secondary"
              >
                Logout
              </button>
            </div>
            <nav className="flex gap-2 overflow-x-auto border-t border-slate-200 px-4 py-3 text-xs font-semibold uppercase tracking-wide">
              {adminLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.exact}
                  className={({ isActive }) =>
                    `whitespace-nowrap rounded-full px-3 py-1 transition ${
                      isActive ? 'bg-primary text-secondary' : 'bg-slate-100 text-slate-600'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="p-4 sm:p-6 lg:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

