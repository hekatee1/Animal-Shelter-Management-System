import { useState } from 'react';
import { submitDonation } from '../../services/donationService.js';
import { useAuth } from '../../hooks/useAuth.js';

const DonationForm = ({ defaultType = 'funds' }) => {
  const { user } = useAuth();
  const [formState, setFormState] = useState({
    donorName: '',
    donorEmail: '',
    donorPhone: '',
    amount: '',
    paymentMethod: 'esewa',
    transactionId: '',
    message: '',
  });
  const [status, setStatus] = useState({ submitting: false, message: '', error: false });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (user?.role === 'admin') {
      setStatus({ submitting: false, message: 'You are an admin. You cannot submit donations through this form.', error: true });
      return;
    }
    try {
      setStatus({ submitting: true, message: '', error: false });
      await submitDonation({ ...formState, amount: Number(formState.amount || 0) });
      setStatus({ submitting: false, message: 'Donation recorded. Thank you for your support!', error: false });
      setFormState({
        donorName: '',
        donorEmail: '',
        donorPhone: '',
        amount: '',
        paymentMethod: 'esewa',
        transactionId: '',
        message: '',
      });
    } catch (error) {
      const message = error.response?.data?.message || 'Donation could not be processed right now.';
      setStatus({ submitting: false, message, error: true });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-primary/20 bg-white p-6 shadow-md">
      <h3 className="text-lg font-semibold text-primary">Support Our Mission</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="donorName" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
            Full Name
          </label>
          <input
            id="donorName"
            name="donorName"
            value={formState.donorName}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label htmlFor="donorEmail" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
            Email
          </label>
          <input
            type="email"
            id="donorEmail"
            name="donorEmail"
            value={formState.donorEmail}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label htmlFor="donorPhone" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
            Phone
          </label>
          <div className="mt-1 flex">
            <span className="inline-flex items-center rounded-l-lg border border-r-0 border-slate-200 bg-slate-50 px-3 text-sm text-slate-500">
              +977
            </span>
            <input
              type="number"
              id="donorPhone"
              name="donorPhone"
              value={formState.donorPhone.replace('+977', '')}
              onChange={(e) => {
                const value = e.target.value;
                if (value.length <= 10) {
                  setFormState((prev) => ({ ...prev, donorPhone: '+977' + value }));
                }
              }}
              placeholder="98xxxxxxxx"
              minLength={10}
              maxLength={10}
              className="no-spinner w-full rounded-r-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        <div>
          <label htmlFor="amount" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
            Amount (NPR)
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formState.amount}
            onChange={handleChange}
            min="100"
            required
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label
            htmlFor="paymentMethod"
            className="block text-sm font-semibold uppercase tracking-wide text-slate-600"
          >
            Payment Method
          </label>
          <select
            id="paymentMethod"
            name="paymentMethod"
            value={formState.paymentMethod}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="esewa">eSewa</option>
            <option value="fonepay">Fonepay</option>
          </select>
        </div>
        <div>
          <label htmlFor="transactionId" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
            Transaction ID
          </label>
          <input
            id="transactionId"
            name="transactionId"
            value={formState.transactionId}
            onChange={handleChange}
            placeholder="Optional"
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
            Message (Optional)
          </label>
          <textarea
            id="message"
            name="message"
            value={formState.message}
            onChange={handleChange}
            rows={3}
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
        {status.submitting ? 'Processing...' : 'Donate Now'}
      </button>
      <p className="text-xs text-slate-500">
        Payments are currently recorded for transparency. Integration with eSewa and Khalti gateways will be enabled
        once API credentials are available.
      </p>
    </form>
  );
};

export default DonationForm;

