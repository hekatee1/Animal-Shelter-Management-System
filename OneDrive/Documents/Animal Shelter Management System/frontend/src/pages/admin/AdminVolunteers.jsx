import { useEffect, useState } from 'react';
import SectionHeader from '../../components/SectionHeader.jsx';
import { fetchVolunteerProfiles, updateVolunteerStatus } from '../../services/volunteerService.js';
import { formatDate } from '../../utils/formatters.js';

const AdminVolunteers = () => {
  const [profiles, setProfiles] = useState([]);
  const [statusUpdating, setStatusUpdating] = useState('');
  const [filter, setFilter] = useState('all');

  const loadData = async () => {
    try {
      const profilesRes = await fetchVolunteerProfiles();
      setProfiles(profilesRes);
    } catch (err) {
      console.error('Failed to load volunteer data', err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      setStatusUpdating(id);
      const updated = await updateVolunteerStatus(id, { status });
      setProfiles((prev) => prev.map((profile) => (profile._id === id ? updated : profile)));
    } catch (err) {
      console.error('Failed to update volunteer status', err);
    } finally {
      setStatusUpdating('');
    }
  };

  const filteredProfiles =
    filter === 'all' ? profiles : profiles.filter((profile) => profile.status === filter);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Volunteers"
        title="Coordinate volunteer teams"
        subtitle="Review profiles and availability."
        align="left"
      />
      <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="all">All statuses</option>
              <option value="pending">Pending</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Showing {filteredProfiles.length} of {profiles.length} volunteers
          </p>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProfiles.map((profile) => (
            <div key={profile._id} className="flex flex-col gap-4 rounded-2xl border border-primary/10 bg-slate-50 p-6 shadow-sm">
              <div>
                <h3 className="text-lg font-semibold text-primary">{profile.user?.fullName}</h3>
                <p className="text-xs uppercase tracking-wide text-slate-500">{profile.user?.email}</p>
                {profile.user?.phone && (
                  <p className="mt-1 text-xs text-slate-500">{profile.user.phone}</p>
                )}
              </div>
              <div className="space-y-2 text-sm text-slate-600">
                <div>
                  <span className="font-semibold text-slate-700">Areas of interest:</span>{' '}
                  {profile.areasOfInterest?.length ? profile.areasOfInterest.join(', ') : 'Not specified'}
                </div>
                {profile.availability && (
                  <div>
                    <span className="font-semibold text-slate-700">Availability:</span> {profile.availability}
                  </div>
                )}
                {profile.skills && (
                  <div>
                    <span className="font-semibold text-slate-700">Skills:</span> {profile.skills}
                  </div>
                )}
                {profile.emergencyContact?.name && (
                  <div className="text-xs text-slate-500">
                    Emergency contact: {profile.emergencyContact.name} ({profile.emergencyContact.phone}) –{' '}
                    {profile.emergencyContact.relation || 'Relation not set'}
                  </div>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <select
                  value={profile.status}
                  onChange={(event) => handleStatusChange(profile._id, event.target.value)}
                  disabled={statusUpdating === profile._id}
                  className="rounded-full border border-slate-300 px-3 py-1 text-xs focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:cursor-not-allowed"
                >
                  <option value="pending">Pending</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                <span className="text-xs uppercase tracking-wide text-slate-500">
                  Joined {formatDate(profile.createdAt)}
                </span>
              </div>
            </div>
          ))}
        </div>
        {filteredProfiles.length === 0 && (
          <div className="mt-6 rounded-2xl border border-dashed border-primary/20 bg-white p-10 text-center text-sm text-slate-500">
            No volunteer profiles match the selected filters.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminVolunteers;

