import { Link } from 'react-router-dom';
import { formatDate } from '../utils/formatters.js';

const statusColors = {
  available: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  adopted: 'bg-emerald-100 text-emerald-700',
  permanent_resident: 'bg-red-100 text-red-700',
};

const AnimalCard = ({ animal }) => {
  const statusBadge = statusColors[animal.adoptionStatus] || 'bg-slate-200 text-slate-700';
  const detailPath = `/animals/${animal._id}`;

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-primary/20 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link to={detailPath} className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        {animal.profileImage ? (
          <img
            src={animal.profileImage}
            alt={animal.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-primary/50">No Image</div>
        )}
        <span className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${statusBadge}`}>
          {animal.adoptionStatus.replace('_', ' ')}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xl font-semibold text-primary">
            <Link to={detailPath} className="transition hover:text-primary-dark">
              {animal.name}
            </Link>
          </h3>
          <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {animal.species || 'Animal'}
          </span>
        </div>
        <p className="text-sm text-slate-600">
          {animal.breed && <span className="font-semibold text-slate-700">{animal.breed}</span>}
          {animal.age ? ` • ${animal.age} years old` : ''}
        </p>
        <p className="mt-3 line-clamp-3 text-sm text-slate-600">{animal.description}</p>
        <div className="mt-4 text-xs text-slate-500">
          Rescued: <span className="font-medium text-slate-700">{formatDate(animal.rescueDate)}</span>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            to={detailPath}
            className="inline-flex items-center justify-center rounded-full border border-primary/20 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary transition hover:border-primary hover:text-primary-dark"
          >
            View profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AnimalCard;

