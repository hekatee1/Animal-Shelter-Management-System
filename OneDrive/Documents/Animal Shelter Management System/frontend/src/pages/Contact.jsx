import { useState } from 'react';
import SectionHeader from '../components/SectionHeader.jsx';
import { submitMessage } from '../services/emergencyMessageService.js';
import { useAuth } from '../hooks/useAuth.js';

const defaultForm = {
  fullName: '',
  phone: '',
  message: '',
};

const Contact = () => {
  const { user } = useAuth();
  const [formState, setFormState] = useState(defaultForm);
  const [status, setStatus] = useState({ sent: false, error: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (user?.role === 'admin') {
        setStatus({ sent: false, error: 'Admin cannot send message.' });
        return;
      }
      setStatus({ sent: false, error: '' });
      await submitMessage(formState);
      setStatus({ sent: true, error: '' });
      setFormState(defaultForm);
    } catch (error) {
      const message = error.response?.data?.message || 'Unable to send your message right now.';
      setStatus({ sent: false, error: message });
    }
  };

  return (
    <div className="container mx-auto space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Contact"
        title="We are here for animals and the community"
        subtitle="Reach out for rescues, partnerships, school programs, or media inquiries."
        align="left"
      />
      <div className="grid gap-10 lg:grid-cols-[1fr,1fr]">
        <div className="space-y-6 rounded-3xl border border-primary/10 bg-white p-8 shadow-sm">
          <h3 className="text-xl font-semibold text-primary">Contact Details</h3>
          <ul className="space-y-4 text-sm text-slate-700">
            <li>
              <strong>Rescue Hotline:</strong> +977 9851242584
            </li>
            <li>
              <strong>Clinic & Rehabilitation Center:</strong>{' '}
              <a
                href="https://maps.app.goo.gl/7vaXvcxDqopctkQLA"
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:underline"
              >
                Gokarneshwor, Kathmandu, Nepal
              </a>
            </li>
            <li>
              <strong>Visiting Hours:</strong> Sun - Fri, 10:00 AM - 5:00 PM
            </li>
          </ul>
          <div className="rounded-2xl border border-primary/10 bg-secondary p-4 text-sm text-slate-700">
            <h4 className="text-lg font-semibold text-primary">Emergency Response</h4>
            <p className="mt-2 leading-relaxed">
              Send location and photos via Viber/WhatsApp: +977 9851242584. Our rescue team will coordinate immediate
              support.
            </p>
          </div>
          <div className="w-full overflow-hidden rounded-2xl">
            <iframe
              title="Shree's Animal Rescue Nepal"
              src="https://maps.app.goo.gl/7vaXvcxDqopctkQLA"
              width="100%"
              height="250"
              loading="lazy"
              style={{ border: 0 }}
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-primary/20 bg-white p-8 shadow-lg">
          <h3 className="text-xl font-semibold text-primary"> SEND US A MESSAGE</h3>
          <p className="text-sm text-slate-600">
            If you are reporting an animal in need of rescue, share the location and a short description about the situation so our team can respond quickly.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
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
              <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                value={formState.phone}
                onChange={handleChange}
                required
                className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                required
                rows={4}
                className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
          {status.sent && <p className="text-sm font-medium text-green-600">Thank you! Our team will follow up soon.</p>}
          {status.error && <p className="text-sm font-medium text-red-600">{status.error}</p>}
          <button
            type="submit"
            className="w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold uppercase tracking-wide text-secondary transition hover:bg-primary-dark"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
