import { useEffect, useState } from 'react';
import { submitAdoptionApplication } from '../../services/adoptionService.js';
import { fetchAnimals } from '../../services/animalService.js';
import { useAuth } from '../../hooks/useAuth.js';

const AdoptionForm = ({ selectedAnimalId, onSuccess }) => {
  const { user } = useAuth();
  const [animals, setAnimals] = useState([]);
  const [formState, setFormState] = useState({
    animal: '',
    applicantName: user?.fullName || '',
    applicantEmail: user?.email || '',
    reasonForAdoption: '',
    householdInformation: '',
    contactNumber: '',
    preferredVisitDate: '',
  });
  const [status, setStatus] = useState({ submitting: false, message: '', error: false });

  useEffect(() => {
    const loadAnimals = async () => {
      try {
        const data = await fetchAnimals({ status: 'available' });
        setAnimals(data);

        if (selectedAnimalId && data.length > 0) {
          const selectedAnimal = data.find((animal) => animal._id === selectedAnimalId);
          if (selectedAnimal) {
            setFormState((prev) => ({ ...prev, animal: selectedAnimal._id }));
          }
        }
      } catch (error) {
        console.error('Failed to load animals', error);
      }
    };
    loadAnimals();
  }, [selectedAnimalId]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (user?.role === 'admin') {
      setStatus({ submitting: false, message: 'You are an admin. You cannot submit adoption applications.', error: true });
      return;
    }
    if (!user && (!formState.applicantName || !formState.applicantEmail)) {
      setStatus({ submitting: false, message: 'Name and email are required.', error: true });
      return;
    }
    if (formState.contactNumber.length !== 14 || !formState.contactNumber.startsWith('+977')) {
      setStatus({ submitting: false, message: 'Please enter a valid Nepal mobile number (10 digits).', error: true });
      return;
    }

    try {
      setStatus({ submitting: true, message: '', error: false });
      const submissionData = {
        ...formState,
        preferredVisitDate: formState.preferredVisitDate ? formState.preferredVisitDate : null,
      };
      await submitAdoptionApplication(submissionData);
      setStatus({ submitting: false, message: 'Application submitted successfully!', error: false });
      setFormState({
        animal: '',
        applicantName: user?.fullName || '',
        applicantEmail: user?.email || '',
        reasonForAdoption: '',
        householdInformation: '',
        contactNumber: '',
        preferredVisitDate: '',
      });
      if (onSuccess) onSuccess();
    } catch (error) {
      const message = error.response?.data?.message || 'Unable to submit application right now.';
      setStatus({ submitting: false, message, error: true });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-primary/20 bg-white p-6 shadow-md">
      <h3 className="text-lg font-semibold text-primary">Adoption Application</h3>
      <div>
        <label htmlFor="animal" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
          Select Animal
        </label>
        <select
          id="animal"
          name="animal"
          value={formState.animal}
          onChange={handleChange}
          required
          className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        >
          <option value="" disabled>
            Select an animal
          </option>
          {animals.map((animal) => (
            <option key={animal._id} value={animal._id}>
              {animal.name}
            </option>
          ))}
        </select>
      </div>
      {!user && (
        <>
          <div>
            <label htmlFor="applicantName" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
              Full Name
            </label>
            <input
              type="text"
              id="applicantName"
              name="applicantName"
              value={formState.applicantName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label htmlFor="applicantEmail" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
              Email
            </label>
            <input
              type="email"
              id="applicantEmail"
              name="applicantEmail"
              value={formState.applicantEmail}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </>
      )}
      <div>
        <label
          htmlFor="reasonForAdoption"
          className="block text-sm font-semibold uppercase tracking-wide text-slate-600"
        >
          Why would you like to adopt?
        </label>
        <textarea
          id="reasonForAdoption"
          name="reasonForAdoption"
          value={formState.reasonForAdoption}
          onChange={handleChange}
          required
          rows={4}
          className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <div>
        <label
          htmlFor="householdInformation"
          className="block text-sm font-semibold uppercase tracking-wide text-slate-600"
        >
          Household Information
        </label>
        <textarea
          id="householdInformation"
          name="householdInformation"
          value={formState.householdInformation}
          onChange={handleChange}
          rows={3}
          className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <div>
        <label htmlFor="contactNumber" className="block text-sm font-semibold uppercase tracking-wide text-slate-600">
          Contact Number
        </label>
        <div className="mt-1 flex">
          <span className="inline-flex items-center rounded-l-lg border border-r-0 border-slate-200 bg-slate-50 px-3 text-sm text-slate-500">
            +977
          </span>
          <input
            type="number"
            id="contactNumber"
            name="contactNumber"
            value={formState.contactNumber.replace('+977', '')}
            onChange={(e) => {
              const value = e.target.value;
              if (value.length <= 10) {
                setFormState((prev) => ({ ...prev, contactNumber: '+977' + value }));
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
          htmlFor="preferredVisitDate"
          className="block text-sm font-semibold uppercase tracking-wide text-slate-600"
        >
          Preferred Visit Date
        </label>
        <input
          type="date"
          id="preferredVisitDate"
          name="preferredVisitDate"
          value={formState.preferredVisitDate}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      {status.message && (
        <p className={`text-sm font-medium ${status.error ? 'text-red-600' : 'text-green-600'}`}>{status.message}</p>
      )}
      <button
        type="submit"
        disabled={status.submitting}
        className="w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold uppercase tracking-wide text-secondary transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-primary/60"
      >
        {status.submitting ? 'Submitting...' : 'Submit Application'}
      </button>
    </form>
  );
};

export default AdoptionForm;

