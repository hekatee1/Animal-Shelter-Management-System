import { useEffect, useMemo, useState } from 'react';
import SectionHeader from '../../components/SectionHeader.jsx';
import { fetchAllDonations, fetchDonationStats, submitDonation } from '../../services/donationService.js';
import { formatCurrency, formatDate } from '../../utils/formatters.js';

const AdminDonations = () => {
  const [donations, setDonations] = useState([]);
  const [stats, setStats] = useState({ totalAmount: 0, totalDonations: 0 });
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [formState, setFormState] = useState({
    donorName: '',
    donorEmail: '',
    amount: '',
    donationType: 'funds',
    paymentMethod: 'cash',
    message: '',
  });
  const [formStatus, setFormStatus] = useState({ submitting: false, message: '', error: false });

  const isFundsDonation = formState.donationType === 'funds';

  const loadDonations = async () => {
    try {
      const [donationsData, statsData] = await Promise.all([fetchAllDonations(), fetchDonationStats()]);
      setDonations(donationsData);
      if (statsData) setStats(statsData);
    } catch (err) {
      console.error('Failed to load donations', err);
    }
  };

  useEffect(() => {
    loadDonations();
  }, []);

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => {
      if (name === 'donationType' && value !== 'funds') {
        return { ...prev, donationType: value, amount: '' };
      }
      return { ...prev, [name]: value };
    });
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    try {
      setFormStatus({ submitting: true, message: '', error: false });
      const donationType = formState.donationType;
      const isFunds = donationType === 'funds';
      const supplyLabelMap = {
        food: 'Food',
        clothes: 'Clothes',
        medicines: 'Medicines',
        other: 'Other supplies',
      };
      const payload = {
        donorName: formState.donorName.trim(),
        donorEmail: formState.donorEmail.trim(),
        amount: formState.amount === '' ? 0 : Number(formState.amount),
        type: isFunds ? 'funds' : 'supplies',
        itemsDescription: isFunds ? '' : supplyLabelMap[donationType] || 'Supplies',
        paymentMethod: isFunds ? formState.paymentMethod : 'cash',
        message: formState.message.trim(),
      };
      await submitDonation(payload);
      setFormStatus({ submitting: false, message: 'In-person donation saved.', error: false });
      setFormState({
        donorName: '',
        donorEmail: '',
        amount: '',
        donationType: 'funds',
        paymentMethod: 'cash',
        message: '',
      });
      await loadDonations();
    } catch (error) {
      const message = error.response?.data?.message || 'Unable to save the donation right now.';
      setFormStatus({ submitting: false, message, error: true });
    }
  };

  const filteredDonations = useMemo(() => {
    return donations.filter((donation) => {
      const matchesSearch =
        search.length === 0 ||
        donation.donorName.toLowerCase().includes(search.toLowerCase()) ||
        donation.donorEmail.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === 'all' || donation.paymentMethod === filter;
      return matchesSearch && matchesFilter;
    });
  }, [donations, search, filter]);

  const fundsStats = useMemo(() => {
    const funds = donations.filter((donation) => donation.type === 'funds');
    const totalAmount = funds.reduce((sum, donation) => sum + (donation.amount || 0), 0);
    return { totalAmount, totalDonations: funds.length };
  }, [donations]);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Donations"
        title="Monitor giving activity"
        subtitle="Track funding sources, receipts, and donation breakdowns."
        align="left"
      />
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Total Raised</p>
          <p className="mt-2 text-3xl font-bold text-primary">{formatCurrency(stats.totalAmount || 0)}</p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Number of Donations</p>
          <p className="mt-2 text-3xl font-bold text-primary">{stats.totalDonations || 0}</p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Average Donation</p>
          <p className="mt-2 text-3xl font-bold text-primary">
            {fundsStats.totalDonations
              ? formatCurrency(fundsStats.totalAmount / fundsStats.totalDonations)
              : 'NPR 0'}
          </p>
        </div>
      </div>
      <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-primary">Log in-person donation</h3>
        <form onSubmit={handleFormSubmit} className="mt-4 grid gap-4 lg:grid-cols-[1.1fr,1.1fr,0.8fr,1fr,1fr]">
          <input
            type="text"
            name="donorName"
            value={formState.donorName}
            onChange={handleFormChange}
            required
            placeholder="Donor name"
            className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <input
            type="email"
            name="donorEmail"
            value={formState.donorEmail}
            onChange={handleFormChange}
            required
            placeholder="Donor email"
            className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <select
            name="donationType"
            value={formState.donationType}
            onChange={handleFormChange}
            className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="funds">Funds</option>
            <option value="food">Food</option>
            <option value="clothes">Clothes</option>
            <option value="medicines">Medicines</option>
            <option value="other">Other supplies</option>
          </select>
          <input
            type="number"
            name="amount"
            value={formState.amount}
            onChange={handleFormChange}
            required={isFundsDonation}
            disabled={!isFundsDonation}
            min="0"
            placeholder={isFundsDonation ? 'Amount (NPR)' : 'Not applicable'}
            className={`w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary ${
              !isFundsDonation ? 'bg-slate-100 text-slate-400' : ''
            }`}
          />
          <select
            name="paymentMethod"
            value={formState.paymentMethod}
            onChange={handleFormChange}
            disabled={!isFundsDonation}
            className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="cash">Cash</option>
            <option value="bank_transfer">Bank Transfer</option>
            <option value="esewa">eSewa</option>
          </select>
          <input
            type="text"
            name="message"
            value={formState.message}
            onChange={handleFormChange}
            placeholder="Note (optional)"
            className="lg:col-span-4 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <button
            type="submit"
            disabled={formStatus.submitting}
            className="w-full rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wide text-secondary transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-primary/60"
          >
            {formStatus.submitting ? 'Saving...' : 'Save donation'}
          </button>
        </form>
        {formStatus.message && (
          <p className={`mt-3 text-sm ${formStatus.error ? 'text-red-600' : 'text-green-600'}`}>
            {formStatus.message}
          </p>
        )}
      </div>
      <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by donor name or email"
              className="w-full rounded-full border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary lg:w-64"
            />
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="all">All payment methods</option>
              <option value="esewa">eSewa</option>
              <option value="khalti">Khalti</option>
              <option value="cash">Cash</option>
              <option value="bank_transfer">Bank Transfer</option>
            </select>
          </div>
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Showing {filteredDonations.length} of {donations.length} donations
          </p>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-primary/5 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Donor</th>
                <th className="px-4 py-3 text-left">Contact</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Amount / Items</th>
                <th className="px-4 py-3 text-left">Method</th>
                <th className="px-4 py-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDonations.map((donation) => (
                <tr key={donation._id} className="bg-white">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-primary">{donation.donorName}</div>
                    {donation.message && <div className="text-xs text-slate-500">{donation.message}</div>}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {donation.donorEmail}
                    <br />
                    {donation.donorPhone}
                  </td>
                  <td className="px-4 py-3 text-xs uppercase tracking-wide text-slate-500">{donation.type}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">
                    {donation.type === 'funds'
                      ? formatCurrency(donation.amount)
                      : donation.itemsDescription || 'N/A'}
                  </td>
                  <td className="px-4 py-3 text-xs uppercase tracking-wide text-slate-500">
                    {donation.paymentMethod}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">{formatDate(donation.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredDonations.length === 0 && (
          <div className="mt-6 rounded-2xl border border-dashed border-primary/20 bg-white p-10 text-center text-sm text-slate-500">
            No donations match the current filters. Try adjusting your search criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDonations;

