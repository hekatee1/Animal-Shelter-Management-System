import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader.jsx';
import { loginUser } from '../services/authService.js';
import { useAuth } from '../hooks/useAuth.js';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formState, setFormState] = useState({ email: '', password: '' });
  const [status, setStatus] = useState({ submitting: false, message: '', error: false });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setStatus({ submitting: true, message: '', error: false });
      const data = await loginUser(formState);
      login(data.user, data.token);
      setStatus({ submitting: false, message: 'Welcome back!', error: false });
      navigate('/admin');
    } catch (error) {
      const statusCode = error.response?.status;
      const message =
        statusCode === 403
          ? 'Admin access only. Please sign in with an administrator account.'
          : error.response?.data?.message || 'Invalid credentials.';
      setStatus({ submitting: false, message, error: true });
    }
  };

  return (
    <div className="container mx-auto max-w-3xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Login"
        title="Administrative access only"
        subtitle="This login is restricted to authorized administrators managing rescue operations and system data."
        align="left"
      />
      <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-primary/20 bg-white p-8 shadow-lg">
        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formState.email}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formState.password}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        {status.message && (
          <p className={`text-sm font-medium ${status.error ? 'text-red-600' : 'text-green-600'}`}>{status.message}</p>
        )}
        <button
          type="submit"
          disabled={status.submitting}
          className="w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold uppercase tracking-wide text-secondary transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-primary/60"
        >
          {status.submitting ? 'Signing in...' : 'Login'}
        </button>
      </form>
    </div>
  );
};

export default Login;

