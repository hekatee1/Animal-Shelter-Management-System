import { useEffect, useMemo, useState } from 'react';
import SectionHeader from '../components/SectionHeader.jsx';
import AnimalCard from '../components/AnimalCard.jsx';
import { fetchAnimals } from '../services/animalService.js';
import { mockAnimals } from '../data/mockAnimals.js';

const Animals = () => {
  const [animals, setAnimals] = useState(mockAnimals);
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    species: 'all',
  });

  useEffect(() => {
    const loadAnimals = async () => {
      try {
        const data = await fetchAnimals();
        if (data.length > 0) {
          setAnimals(data);
        }
      } catch (error) {
        console.error('Failed to load animals', error);
      }
    };
    loadAnimals();
  }, []);

  const filteredAnimals = useMemo(() => {
    return animals.filter((animal) => {
      const matchesSearch =
        filters.search.length === 0 ||
        animal.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        (animal.breed && animal.breed.toLowerCase().includes(filters.search.toLowerCase()));
      const matchesStatus = filters.status === 'all' || animal.adoptionStatus === filters.status;
      const matchesSpecies = filters.species === 'all' || (animal.species || '').toLowerCase() === filters.species;
      return matchesSearch && matchesStatus && matchesSpecies;
    });
  }, [animals, filters]);

  const sortedAnimals = useMemo(() => {
    return [...filteredAnimals].sort((a, b) => {
      const aTime = a.rescueDate ? Date.parse(a.rescueDate) : Number.POSITIVE_INFINITY;
      const bTime = b.rescueDate ? Date.parse(b.rescueDate) : Number.POSITIVE_INFINITY;
      return aTime - bTime;
    });
  }, [filteredAnimals]);

  const speciesOptions = useMemo(() => {
    const speciesSet = new Set(animals.map((animal) => (animal.species || '').toLowerCase()).filter(Boolean));
    return Array.from(speciesSet);
  }, [animals]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="container mx-auto space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Our Animals"
        title="Browse rescued animals seeking love and safety"
        subtitle="Use the filters to find adoptable companions or meet our permanent residents."
        align="left"
      />
      <div className="grid gap-4 rounded-2xl border border-primary/10 bg-white p-6 shadow-sm lg:grid-cols-4 lg:items-end">
        <div className="lg:col-span-2">
          <label htmlFor="search" className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Search
          </label>
          <input
            id="search"
            name="search"
            value={filters.search}
            onChange={handleFilterChange}
            placeholder="Search by name or breed"
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label htmlFor="status" className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Adoption Status
          </label>
          <select
            id="status"
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="all">All</option>
            <option value="available">Available</option>
            <option value="pending">Pending</option>
            <option value="adopted">Adopted</option>
            <option value="permanent_resident">Permanent Residents</option>
          </select>
        </div>
        <div>
          <label htmlFor="species" className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Species
          </label>
          <select
            id="species"
            name="species"
            value={filters.species}
            onChange={handleFilterChange}
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="all">All</option>
            {speciesOptions.map((species) => (
              <option key={species} value={species}>
                {species.charAt(0).toUpperCase() + species.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sortedAnimals.map((animal) => (
          <AnimalCard key={animal._id} animal={animal} />
        ))}
      </div>
      {sortedAnimals.length === 0 && (
        <div className="rounded-2xl border border-dashed border-primary/20 bg-white p-10 text-center text-sm text-slate-600">
          No animals found for the selected criteria. Please adjust your filters or check back soon.
        </div>
      )}
    </div>
  );
};

export default Animals;

