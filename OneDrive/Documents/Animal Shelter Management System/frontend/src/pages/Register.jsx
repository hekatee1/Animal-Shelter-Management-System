import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader.jsx';
import { registerUser } from '../services/authService.js';
import { useAuth } from '../hooks/useAuth.js';

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
  });
  const [status, setStatus] = useState({ submitting: false, message: '', error: false });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setStatus({ submitting: true, message: '', error: false });
      const data = await registerUser(formState);
      login(data.user, data.token);
      setStatus({ submitting: false, message: 'Welcome to the rescue community!', error: false });
      navigate('/');
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed. Please try again.';
      setStatus({ submitting: false, message, error: true });
    }
  };

  return (
    <div className="container mx-auto max-w-3xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Register"
        title="Create your Animal Welfare System account"
        subtitle="Register to adopt, donate securely, track volunteer tasks, and access personalized dashboards."
        align="left"
      />
      <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-primary/20 bg-white p-8 shadow-lg">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            value={formState.fullName}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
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
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            value={formState.phone}
            onChange={handleChange}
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
          {status.submitting ? 'Creating account...' : 'Register'}
        </button>
        <p className="text-xs text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-primary hover:underline">
            Login here.
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;

