import { useEffect, useState } from 'react';
import SectionHeader from '../../components/SectionHeader.jsx';
import { fetchAnimals } from '../../services/animalService.js';
import { fetchAllApplications, updateApplicationStatus } from '../../services/adoptionService.js';
import { fetchAllDonations, fetchDonationStats } from '../../services/donationService.js';
import { fetchVolunteerProfiles } from '../../services/volunteerService.js';
import { fetchDashboardSummary } from '../../services/dashboardService.js';
import { formatCurrency, formatDate } from '../../utils/formatters.js';

const AdminOverview = () => {
  const [loading, setLoading] = useState(true);
  const [animals, setAnimals] = useState([]);
  const [applications, setApplications] = useState([]);
  const [donations, setDonations] = useState([]);
  const [donationStats, setDonationStats] = useState({ totalAmount: 0, totalDonations: 0 });
  const [volunteers, setVolunteers] = useState([]);
  const [summary, setSummary] = useState({});
  const [statusUpdate, setStatusUpdate] = useState({ applicationId: '', status: 'approved', adminNotes: '' });
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);
        const [
          animalRes,
          applicationRes,
          donationRes,
          donationStatsRes,
          volunteerRes,
          summaryRes,
        ] = await Promise.allSettled([
          fetchAnimals(),
          fetchAllApplications(),
          fetchAllDonations(),
          fetchDonationStats(),
          fetchVolunteerProfiles(),
          fetchDashboardSummary(),
        ]);

        if (animalRes.status === 'fulfilled') setAnimals(animalRes.value);
        if (applicationRes.status === 'fulfilled') setApplications(applicationRes.value);
        if (donationRes.status === 'fulfilled') setDonations(donationRes.value);
        if (donationStatsRes.status === 'fulfilled' && donationStatsRes.value) setDonationStats(donationStatsRes.value);
        if (volunteerRes.status === 'fulfilled') setVolunteers(volunteerRes.value);
        if (summaryRes.status === 'fulfilled' && summaryRes.value) setSummary(summaryRes.value);
      } catch (error) {
        console.error('Failed to load dashboard data', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const handleStatusSubmit = async (event) => {
    event.preventDefault();
    if (!statusUpdate.applicationId) {
      setFeedback('Select an application to update.');
      return;
    }
    try {
      await updateApplicationStatus(statusUpdate.applicationId, {
        status: statusUpdate.status,
        adminNotes: statusUpdate.adminNotes,
      });
      setFeedback('Application updated successfully.');
      setApplications((prev) =>
        prev.map((application) =>
          application._id === statusUpdate.applicationId
            ? { ...application, status: statusUpdate.status, adminNotes: statusUpdate.adminNotes }
            : application
        )
      );
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update application.';
      setFeedback(message);
    }
  };

  if (loading) {
    return (
      <div className="rounded-3xl border border-primary/10 bg-white p-6 text-center text-sm text-slate-600 shadow-sm">
        Loading dashboard data...
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <SectionHeader
        eyebrow="Admin"
        title="Operations Overview"
        subtitle="Monitor animals, adoptions, donations, and volunteers in one place."
        align="left"
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Animals</div>
          <div className="mt-2 text-3xl font-bold text-primary">{animals.length}</div>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Adoption Applications</div>
          <div className="mt-2 text-3xl font-bold text-primary">{applications.length}</div>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Total Donations</div>
          <div className="mt-2 text-3xl font-bold text-primary">
            {formatCurrency(donationStats.totalAmount || 0)}
          </div>
          <div className="text-xs text-slate-500">{donationStats.totalDonations || 0} contributions</div>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Volunteers</div>
          <div className="mt-2 text-3xl font-bold text-primary">{volunteers.length}</div>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-primary">Adoption Applications</h3>
          <div className="mt-4 h-64 overflow-y-auto rounded-2xl border border-primary/5">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-primary/5 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-2">Animal</th>
                  <th className="px-4 py-2">Applicant</th>
                  <th className="px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((application) => (
                  <tr key={application._id} className="border-t border-primary/5">
                    <td className="px-4 py-2 text-sm text-slate-700">{application.animal?.name}</td>
                    <td className="px-4 py-2 text-sm text-slate-700">{application.applicant?.fullName}</td>
                    <td className="px-4 py-2 text-xs uppercase text-slate-500">{application.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <form onSubmit={handleStatusSubmit} className="mt-4 grid gap-3 text-sm text-slate-700 md:grid-cols-4">
            <select
              name="applicationId"
              value={statusUpdate.applicationId}
              onChange={(event) =>
                setStatusUpdate((prev) => ({ ...prev, applicationId: event.target.value }))
              }
              className="md:col-span-2 rounded-full border border-slate-200 px-4 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="">Select application</option>
              {applications.map((application) => (
                <option key={application._id} value={application._id}>
                  {application.animal?.name} • {application.applicant?.fullName}
                </option>
              ))}
            </select>
            <select
              name="status"
              value={statusUpdate.status}
              onChange={(event) =>
                setStatusUpdate((prev) => ({ ...prev, status: event.target.value }))
              }
              className="rounded-full border border-slate-200 px-4 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="approved">Approve</option>
              <option value="rejected">Reject</option>
              <option value="pending">Pending</option>
            </select>
            <button
              type="submit"
              className="rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wide text-secondary"
            >
              Update
            </button>
            <textarea
              name="adminNotes"
              value={statusUpdate.adminNotes}
              onChange={(event) =>
                setStatusUpdate((prev) => ({ ...prev, adminNotes: event.target.value }))
              }
              placeholder="Admin notes"
              className="md:col-span-4 rounded-2xl border border-slate-200 px-4 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </form>
          {feedback && <p className="mt-2 text-xs text-primary">{feedback}</p>}
        </div>
        <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-primary">Recent Donations</h3>
          <div className="mt-4 h-64 overflow-y-auto rounded-2xl border border-primary/5">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-primary/5 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-2">Donor</th>
                  <th className="px-4 py-2">Amount</th>
                  <th className="px-4 py-2">Method</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((donation) => (
                  <tr key={donation._id} className="border-t border-primary/5">
                    <td className="px-4 py-2 text-sm text-slate-700">{donation.donorName}</td>
                    <td className="px-4 py-2 text-sm text-slate-700">
                      {donation.type === 'funds' ? formatCurrency(donation.amount) : donation.itemsDescription}
                    </td>
                    <td className="px-4 py-2 text-xs uppercase text-slate-500">{donation.paymentMethod}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 grid gap-3 text-sm text-slate-700">
            <div className="rounded-2xl border border-primary/10 bg-secondary p-4">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Latest Metrics</div>
              <ul className="mt-2 space-y-2">
                {summary.animals?.map((item) => (
                  <li key={item._id} className="flex justify-between text-sm">
                    <span>{item._id}</span>
                    <span className="font-semibold text-primary">{item.count}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-primary">Volunteers</h3>
          <div className="mt-4 h-64 overflow-y-auto rounded-2xl border border-primary/5">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-primary/5 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Interests</th>
                  <th className="px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {volunteers.map((volunteer) => (
                  <tr key={volunteer._id} className="border-t border-primary/5">
                    <td className="px-4 py-2 text-sm text-slate-700">{volunteer.user?.fullName}</td>
                    <td className="px-4 py-2 text-sm text-slate-700">
                      {volunteer.areasOfInterest?.join(', ') || 'N/A'}
                    </td>
                    <td className="px-4 py-2 text-xs uppercase text-slate-500">{volunteer.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;

