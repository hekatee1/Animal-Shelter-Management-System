import { useState } from 'react';
import { registerVolunteer } from '../../services/volunteerService.js';
import { useAuth } from '../../hooks/useAuth.js';

const defaultState = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  areasOfInterest: '',
  availability: '',
  skills: '',
  emergencyContactName: '',
  emergencyContactPhone: '',
  emergencyContactRelation: '',
};

const VolunteerForm = () => {
  const { user } = useAuth();
  const [formState, setFormState] = useState(defaultState);
  const [status, setStatus] = useState({ submitting: false, message: '', error: false });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (user?.role === 'admin') {
      setStatus({ submitting: false, message: 'You are an admin. You cannot register as a volunteer.', error: true });
      return;
    }
    const payload = {
      fullName: formState.fullName,
      email: formState.email,
      phone: formState.phone,
      address: formState.address,
      areasOfInterest: formState.areasOfInterest ? [formState.areasOfInterest] : [],
      availability: formState.availability,
      skills: formState.skills,
      emergencyContact: {
        name: formState.emergencyContactName,
        phone: formState.emergencyContactPhone,
        relation: formState.emergencyContactRelation,
      },
    };

    try {
      setStatus({ submitting: true, message: '', error: false });
      await registerVolunteer(payload);
      setStatus({
        submitting: false,
        message: 'Thank you! Your volunteer application has been received.',
        error: false,
      });
      setFormState(defaultState);
    } catch (error) {
      const message = error.response?.data?.message || 'Unable to process volunteer registration right now.';
      setStatus({ submitting: false, message, error: true });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-primary/20 bg-white p-6 shadow-md">
      <h3 className="text-lg font-semibold text-primary">Volunteer Registration</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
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
          <label htmlFor="email" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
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
          <label htmlFor="phone" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
            Contact Number
          </label>
          <div className="mt-1 flex">
            <span className="inline-flex items-center rounded-l-lg border border-r-0 border-slate-200 bg-slate-50 px-3 text-sm text-slate-500">
              +977
            </span>
            <input
              type="number"
              id="phone"
              name="phone"
              value={formState.phone.replace('+977', '')}
              onChange={(event) => {
                const value = event.target.value;
                if (value.length <= 10) {
                  setFormState((prev) => ({ ...prev, phone: `+977${value}` }));
                }
              }}
              placeholder="98xxxxxxxx"
              minLength={10}
              maxLength={10}
              className="no-spinner w-full rounded-r-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="address" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
            Address
          </label>
          <input
            id="address"
            name="address"
            value={formState.address}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="areasOfInterest"
            className="block text-sm font-semibold uppercase tracking-wide text-slate-600"
          >
            Area of Interest
          </label>
          <select
            id="areasOfInterest"
            name="areasOfInterest"
            value={formState.areasOfInterest}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="" disabled>
              Select an area of interest
            </option>
            {[
              'Rescue & Transport',
              'Clinic Support',
              'Foster Care',
              'Community Outreach',
              'Fundraising & Events',
              'Digital Media & Storytelling',
            ].map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="availability" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
            Availability
          </label>
          <select
            id="availability"
            name="availability"
            value={formState.availability}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="" disabled>
              Select availability
            </option>
            {['Daily', 'Weekly', 'On weekends', 'Monthly'].map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="skills" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
            Skills
          </label>
          <input
            id="skills"
            name="skills"
            value={formState.skills}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label
            htmlFor="emergencyContactName"
            className="block text-sm font-semibold uppercase tracking-wide text-slate-600"
          >
            Emergency Contact Name
          </label>
          <input
            id="emergencyContactName"
            name="emergencyContactName"
            value={formState.emergencyContactName}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label
            htmlFor="emergencyContactPhone"
            className="block text-sm font-semibold uppercase tracking-wide text-slate-600"
          >
            Emergency Contact Phone
          </label>
          <div className="mt-1 flex">
            <span className="inline-flex items-center rounded-l-lg border border-r-0 border-slate-200 bg-slate-50 px-3 text-sm text-slate-500">
              +977
            </span>
            <input
              type="number"
              id="emergencyContactPhone"
              name="emergencyContactPhone"
              value={formState.emergencyContactPhone.replace('+977', '')}
              onChange={(event) => {
                const value = event.target.value;
                if (value.length <= 10) {
                  setFormState((prev) => ({ ...prev, emergencyContactPhone: `+977${value}` }));
                }
              }}
              required
              placeholder="98xxxxxxxx"
              minLength={10}
              maxLength={10}
              className="no-spinner w-full rounded-r-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="emergencyContactRelation"
            className="block text-sm font-semibold uppercase tracking-wide text-slate-600"
          >
            Emergency Contact Relation
          </label>
          <input
            id="emergencyContactRelation"
            name="emergencyContactRelation"
            value={formState.emergencyContactRelation}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>
      {status.message && (
        <p className={`text-sm font-medium ${status.error ? 'text-red-600' : 'text-green-600'}`}>{status.message}</p>
      )}
      <button
        type="submit"
        disabled={status.submitting}
        className="w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold uppercase tracking-wide text-secondary transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-primary/60"
      >
        {status.submitting ? 'Submitting...' : 'Submit Volunteer Application'}
      </button>
    </form>
  );
};

export default VolunteerForm;

