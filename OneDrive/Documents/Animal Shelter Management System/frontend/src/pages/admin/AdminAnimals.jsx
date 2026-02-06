import { useEffect, useMemo, useState } from 'react';
import { fetchAnimals, createAnimal, updateAnimal, deleteAnimal, uploadAnimalImage } from '../../services/animalService.js';
import SectionHeader from '../../components/SectionHeader.jsx';

const defaultForm = {
  name: '',
  species: 'Dog',
  breed: '',
  age: '',
  gender: 'unknown',
  healthStatus: '',
  vaccinationStatus: '',
  description: '',
  rescueDate: '',
  adoptionStatus: 'available',
  isAdoptable: true,
};

const AdminAnimals = () => {
  const [animals, setAnimals] = useState([]);
  const [formState, setFormState] = useState(defaultForm);
  const [filters, setFilters] = useState({ search: '', status: 'all' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [editingId, setEditingId] = useState('');

  const loadAnimals = async () => {
    try {
      const data = await fetchAnimals();
      setAnimals(data);
    } catch (err) {
      console.error('Failed to load animals', err);
      setError('Unable to load animal data. Please try again.');
    }
  };

  useEffect(() => {
    loadAnimals();
  }, []);

  const filteredAnimals = useMemo(() => {
    return animals.filter((animal) => {
      const matchesSearch =
        filters.search.length === 0 ||
        animal.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        (animal.breed || '').toLowerCase().includes(filters.search.toLowerCase());
      const matchesStatus = filters.status === 'all' || animal.adoptionStatus === filters.status;
      return matchesSearch && matchesStatus;
    });
  }, [animals, filters]);

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormState((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      let imageUrl = undefined;
      
      // If an image is selected, upload it first
      if (selectedImage) {
        imageUrl = await uploadAnimalImage(selectedImage);
      }
      
      const payload = {
        ...formState,
        age: formState.age ? Number(formState.age) : undefined,
      };
      
      // Only include profileImage if an image was uploaded
      if (imageUrl) {
        payload.profileImage = imageUrl;
      }
      
      if (editingId) {
        const updated = await updateAnimal(editingId, payload);
        setAnimals((prev) => prev.map((animal) => (animal._id === editingId ? updated : animal)));
      } else {
        const animal = await createAnimal(payload);
        setAnimals((prev) => [animal, ...prev]);
      }
      setFormState(defaultForm);
      setSelectedImage(null);
      setImagePreview('');
      setEditingId('');
      // Reset file input
      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) fileInput.value = '';
    } catch (err) {
      console.error('Error creating animal:', err);
      let message = 'Failed to create animal profile.';
      if (err.response?.data?.message) {
        message = err.response.data.message;
      } else if (err.response?.data?.errors && err.response.data.errors.length > 0) {
        message = err.response.data.errors.map(e => e.message || e).join(', ');
      }
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const updated = await updateAnimal(id, { adoptionStatus: status, isAdoptable: status === 'available' });
      setAnimals((prev) => prev.map((animal) => (animal._id === id ? updated : animal)));
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this animal profile? This action cannot be undone.');
    if (!confirmed) return;
    try {
      await deleteAnimal(id);
      setAnimals((prev) => prev.filter((animal) => animal._id !== id));
    } catch (err) {
      console.error('Failed to delete animal', err);
    }
  };

  const handleEdit = (animal) => {
    setFormState({
      name: animal.name || '',
      species: animal.species || 'Dog',
      breed: animal.breed || '',
      age: animal.age ?? '',
      gender: animal.gender || 'unknown',
      healthStatus: animal.healthStatus || '',
      vaccinationStatus: animal.vaccinationStatus || '',
      description: animal.description || '',
      rescueDate: animal.rescueDate ? new Date(animal.rescueDate).toISOString().split('T')[0] : '',
      adoptionStatus: animal.adoptionStatus || 'available',
      isAdoptable: Boolean(animal.isAdoptable),
    });
    setSelectedImage(null);
    setImagePreview(animal.profileImage || '');
    setEditingId(animal._id);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setFormState(defaultForm);
    setSelectedImage(null);
    setImagePreview('');
    setEditingId('');
    setError('');
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) fileInput.value = '';
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Animals"
        title="Manage rescue profiles"
        subtitle="Add new rescues, update their status, or archive completed cases."
        align="left"
      />
      <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
        <div className="grid gap-4 lg:grid-cols-3">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Name</label>
            <input
              name="name"
              value={formState.name}
              onChange={handleInputChange}
              required
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Species</label>
            <input
              name="species"
              value={formState.species}
              onChange={handleInputChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Breed</label>
            <input
              name="breed"
              value={formState.breed}
              onChange={handleInputChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Age (years)</label>
            <input
              type="number"
              name="age"
              value={formState.age}
              onChange={handleInputChange}
              min="0"
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Gender</label>
            <select
              name="gender"
              value={formState.gender}
              onChange={handleInputChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="unknown">Unknown</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Rescue Date</label>
            <input
              type="date"
              name="rescueDate"
              value={formState.rescueDate}
              onChange={handleInputChange}
              required
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Health Status</label>
            <textarea
              name="healthStatus"
              value={formState.healthStatus}
              onChange={handleInputChange}
              rows={2}
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Vaccinated</label>
            <select
              name="vaccinationStatus"
              value={formState.vaccinationStatus}
              onChange={handleInputChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="">Not set</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Description</label>
            <textarea
              name="description"
              value={formState.description}
              onChange={handleInputChange}
              rows={2}
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Profile Image</label>
          <input
            type="file"
            name="profileImageFile"
            accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
            onChange={handleImageChange}
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-secondary hover:file:bg-primary-dark"
          />
          {imagePreview && (
            <div className="mt-2">
              <img 
                src={imagePreview} 
                alt="Preview" 
                className="h-32 w-32 rounded-lg object-cover border border-slate-200"
              />
              <p className="text-xs text-slate-500 mt-1">Image preview</p>
            </div>
          )}
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex items-center justify-between">
          <label className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <input
              type="checkbox"
              name="isAdoptable"
              checked={formState.isAdoptable}
              onChange={handleInputChange}
              className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
            />
            Mark as adoptable
          </label>
          <div className="flex flex-wrap gap-3">
            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="rounded-full border border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600 transition hover:bg-slate-100"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-wide text-secondary transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-primary/60"
            >
              {submitting ? 'Saving...' : editingId ? 'Update Animal' : 'Add Animal'}
            </button>
          </div>
        </div>
      </form>
      <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid gap-4 sm:grid-cols-2 lg:flex lg:items-center lg:gap-6">
            <input
              placeholder="Search animals..."
              value={filters.search}
              onChange={(event) => setFilters((prev) => ({ ...prev, search: event.target.value }))}
              className="w-full rounded-full border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <select
              value={filters.status}
              onChange={(event) => setFilters((prev) => ({ ...prev, status: event.target.value }))}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="all">All statuses</option>
              <option value="available">Available</option>
              <option value="pending">Pending</option>
              <option value="adopted">Adopted</option>
              <option value="permanent_resident">Permanent Residents</option>
            </select>
          </div>
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Showing {filteredAnimals.length} of {animals.length} animals
          </p>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredAnimals.map((animal) => (
            <div key={animal._id} className="flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-slate-50 shadow-sm">
              {animal.profileImage && (
                <img
                  src={animal.profileImage}
                  alt={animal.name}
                  className="aspect-square w-full bg-slate-100 object-contain"
                  loading="lazy"
                />
              )}
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-primary">{animal.name}</h3>
                    <p className="text-xs uppercase tracking-wide text-slate-500">{animal.species}</p>
                  </div>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                    {animal.adoptionStatus.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-sm text-slate-600">{animal.description || 'No description provided.'}</p>
                <div className="mt-auto space-y-3 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold uppercase tracking-wide text-slate-600">Health:</span>
                    <span>{animal.healthStatus || 'N/A'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold uppercase tracking-wide text-slate-600">Vaccinated:</span>
                    <span>{animal.vaccinationStatus ? animal.vaccinationStatus.toUpperCase() : 'UNKNOWN'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold uppercase tracking-wide text-slate-600">Rescued:</span>
                    <span>{animal.rescueDate ? new Date(animal.rescueDate).toLocaleDateString() : 'Unknown'}</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
                  <select
                    value={animal.adoptionStatus}
                    onChange={(event) => handleStatusChange(animal._id, event.target.value)}
                    className="rounded-full border border-slate-300 px-3 py-1 text-xs focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="available">Available</option>
                    <option value="pending">Pending</option>
                    <option value="adopted">Adopted</option>
                    <option value="permanent_resident">Permanent Resident</option>
                  </select>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(animal)}
                      className="rounded-full border border-primary/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary transition hover:bg-primary/10"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(animal._id)}
                      className="rounded-full border border-red-200 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-600 transition hover:bg-red-600 hover:text-white"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {filteredAnimals.length === 0 && (
          <div className="mt-6 rounded-2xl border border-dashed border-primary/20 bg-white p-10 text-center text-sm text-slate-500">
            No animals match your filters. Adjust search criteria or register a new rescue profile.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminAnimals;
