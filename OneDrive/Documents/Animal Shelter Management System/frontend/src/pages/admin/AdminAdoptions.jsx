import { useEffect, useMemo, useState } from 'react';
import SectionHeader from '../../components/SectionHeader.jsx';
import { fetchAllApplications, updateApplicationStatus } from '../../services/adoptionService.js';
import { formatDate } from '../../utils/formatters.js';

const AdminAdoptions = () => {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [updatingId, setUpdatingId] = useState('');
  const [error, setError] = useState('');

  const loadApplications = async () => {
    try {
      const data = await fetchAllApplications();
      setApplications(data);
    } catch (err) {
      console.error('Failed to load applications', err);
      setError('Unable to load adoption applications.');
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const applicantName =
        application.applicant?.fullName || application.applicantName || application.applicantEmail || '';
      const matchesSearch =
        search.length === 0 ||
        applicantName.toLowerCase().includes(search.toLowerCase()) ||
        application.animal?.name?.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = filter === 'all' || application.status === filter;
      return matchesSearch && matchesStatus;
    });
  }, [applications, search, filter]);

  const handleStatusUpdate = async (id, status) => {
    try {
      setUpdatingId(id);
      await updateApplicationStatus(id, { status });
      setApplications((prev) => prev.map((item) => (item._id === id ? { ...item, status } : item)));
    } catch (err) {
      console.error('Failed to update application', err);
      setError(err.response?.data?.message || 'Unable to update application.');
    } finally {
      setUpdatingId('');
    }
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Adoptions"
        title="Review adoption applications"
        subtitle="Approve or reject applications and leave notes for follow-up."
        align="left"
      />
      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}
      <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by animal or applicant"
              className="w-full rounded-full border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary lg:w-64"
            />
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="all">All statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Showing {filteredApplications.length} of {applications.length} applications
          </p>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-primary/5 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Animal</th>
                <th className="px-4 py-3 text-left">Applicant</th>
                <th className="px-4 py-3 text-left">Contact</th>
                <th className="px-4 py-3 text-left">Submitted</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredApplications.map((application) => (
                <tr key={application._id} className="bg-white">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-primary">{application.animal?.name}</div>
                    <div className="text-xs text-slate-500">{application.reasonForAdoption}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-800">
                      {application.applicant?.fullName || application.applicantName || 'Anonymous applicant'}
                    </div>
                    <div className="text-xs text-slate-500">{application.householdInformation || 'No details'}</div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {application.contactNumber}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {formatDate(application.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                        application.status === 'approved'
                          ? 'bg-green-100 text-green-700'
                          : application.status === 'rejected'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {application.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleStatusUpdate(application._id, 'approved')}
                        disabled={updatingId === application._id}
                        className="rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-secondary transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-primary/60"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusUpdate(application._id, 'rejected')}
                        disabled={updatingId === application._id}
                        className="rounded-full border border-red-300 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-600 transition hover:bg-red-600 hover:text-white disabled:cursor-not-allowed"
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredApplications.length === 0 && (
          <div className="mt-6 rounded-2xl border border-dashed border-primary/20 bg-white p-10 text-center text-sm text-slate-500">
            No applications match your filters right now.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminAdoptions;

