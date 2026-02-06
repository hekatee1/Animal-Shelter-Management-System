import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader.jsx';
import AdoptionForm from '../components/forms/AdoptionForm.jsx';
import { fetchAnimalById } from '../services/animalService.js';
import { mockAnimals } from '../data/mockAnimals.js';
import { formatDate } from '../utils/formatters.js';

const statusColors = {
  available: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  adopted: 'bg-emerald-100 text-emerald-700',
  permanent_resident: 'bg-red-100 text-red-700',
};

const AnimalDetail = () => {
  const { id } = useParams();
  const [animal, setAnimal] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const adoptionRef = useRef(null);

  useEffect(() => {
    const loadAnimal = async () => {
      setIsLoading(true);
      setError('');
      try {
        const data = await fetchAnimalById(id);
        if (data) {
          setAnimal(data);
          return;
        }
      } catch (loadError) {
        console.error('Failed to load animal profile', loadError);
      }

      const fallback = mockAnimals.find((item) => item._id === id);
      if (fallback) {
        setAnimal(fallback);
      } else {
        setError('This animal profile is not available yet.');
      }
      setIsLoading(false);
    };

    loadAnimal();
  }, [id]);

  useEffect(() => {
    if (animal) {
      setIsLoading(false);
    }
  }, [animal]);

  const statusBadge = animal ? statusColors[animal.adoptionStatus] || 'bg-slate-200 text-slate-700' : '';
  const handleStartAdoption = () => {
    adoptionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="container mx-auto space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-sm text-slate-500">
        <Link to="/animals" className="font-medium text-primary transition hover:text-primary-dark">
          Our Animals
        </Link>
        <span className="mx-2">/</span>
        <span>{animal?.name || 'Profile'}</span>
      </div>

      <SectionHeader
        eyebrow="Animal Profile"
        title={animal?.name || 'Rescue profile'}
        subtitle="Meet one of our rescued companions and learn their full story."
        align="left"
      />

      {isLoading && (
        <div className="rounded-2xl border border-primary/10 bg-white p-10 text-sm text-slate-600">
          Loading profile details...
        </div>
      )}

      {!isLoading && error && (
        <div className="rounded-2xl border border-dashed border-primary/20 bg-white p-10 text-sm text-slate-600">
          {error}
        </div>
      )}

      {!isLoading && !error && animal && (
        <div className="grid gap-10 lg:grid-cols-[1.15fr,0.85fr]">
          <div className="overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-sm">
            <div className="relative aspect-[4/3] bg-slate-100">
              {animal.profileImage ? (
                <img src={animal.profileImage} alt={animal.name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-primary/50">No Image</div>
              )}
              <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${statusBadge}`}>
                {animal.adoptionStatus?.replace('_', ' ') || 'status unknown'}
              </span>
            </div>
            <div className="space-y-4 p-8">
              <h2 className="text-2xl font-semibold text-primary">About {animal.name}</h2>
              <p className="text-sm text-slate-600">{animal.description || 'No description has been added yet.'}</p>
              {animal.isAdoptable && (
                <button
                  type="button"
                  onClick={handleStartAdoption}
                  className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-xs font-semibold uppercase tracking-wide text-secondary transition hover:bg-primary-dark"
                >
                  Start adoption
                </button>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-primary">Profile details</h3>
              <dl className="mt-4 grid gap-4 text-sm text-slate-700 sm:grid-cols-2">
                <div>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">Species</dt>
                  <dd className="mt-1 font-medium">{animal.species || 'Not specified'}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">Breed</dt>
                  <dd className="mt-1 font-medium">{animal.breed || 'Not specified'}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">Age</dt>
                  <dd className="mt-1 font-medium">{animal.age ? `${animal.age} years` : 'Unknown'}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">Gender</dt>
                  <dd className="mt-1 font-medium">{animal.gender || 'Unknown'}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">Health status</dt>
                  <dd className="mt-1 font-medium">{animal.healthStatus || 'Not specified'}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">Vaccination</dt>
                  <dd className="mt-1 font-medium">{animal.vaccinationStatus || 'Not specified'}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">Rescue date</dt>
                  <dd className="mt-1 font-medium">{formatDate(animal.rescueDate)}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">Adoption status</dt>
                  <dd className="mt-1 font-medium">{animal.adoptionStatus?.replace('_', ' ') || 'Unknown'}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-primary/10 bg-slate-50 p-6 text-sm text-slate-600">
              Want to meet {animal.name}? Visit our center or reach out to learn about next steps.
            </div>
          </div>
        </div>
      )}

      {!isLoading && !error && animal && animal.isAdoptable && (
        <section ref={adoptionRef} className="rounded-3xl border border-primary/10 bg-white p-8 shadow-lg">
          <SectionHeader
            eyebrow="Adoption Application"
            title={`Apply to adopt ${animal.name}`}
            subtitle="Complete the form below and our team will follow up with next steps."
            align="left"
          />
          <AdoptionForm selectedAnimalId={animal._id} />
        </section>
      )}
    </div>
  );
};

export default AnimalDetail;
