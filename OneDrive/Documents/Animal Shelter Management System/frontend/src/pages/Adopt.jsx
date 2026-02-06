import { useEffect, useState } from 'react';
import SectionHeader from '../components/SectionHeader.jsx';
import AnimalCard from '../components/AnimalCard.jsx';
import AdoptionForm from '../components/forms/AdoptionForm.jsx';
import { fetchAnimals } from '../services/animalService.js';
import { mockAnimals } from '../data/mockAnimals.js';

const Adopt = () => {
  const [animals, setAnimals] = useState(mockAnimals.filter((animal) => animal.adoptionStatus === 'available'));

  useEffect(() => {
    const loadAnimals = async () => {
      try {
        const data = await fetchAnimals({ status: 'available' });
        if (data.length > 0) {
          setAnimals(data);
        }
      } catch (error) {
        console.error('Failed to load adoptable animals', error);
      }
    };
    loadAnimals();
  }, []);

  return (
    <div className="container mx-auto space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Adopt"
        title="Bring home a lifelong companion"
        subtitle="Our adoption process ensures the best match between animals and adopters, prioritizing safety and wellbeing."
        align="left"
      />
      <div className="grid gap-10 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {animals.map((animal) => (
              <AnimalCard key={animal._id} animal={animal} />
            ))}
          </div>
          {animals.length === 0 && (
            <div className="rounded-2xl border border-dashed border-primary/20 bg-white p-8 text-center text-sm text-slate-600">
              We are preparing new adoption profiles. Please check back soon or follow us on social media for updates.
            </div>
          )}
        </div>
        <AdoptionForm />
      </div>
      <div className="grid gap-6 rounded-3xl border border-primary/10 bg-white p-10 text-sm text-slate-700 shadow-sm lg:grid-cols-3">
        {[
          {
            title: 'Step 1: Application',
            description: 'Submit your adoption application with household details and contact information.',
          },
          {
            title: 'Step 2: Home Visit',
            description: 'Our adoption coordinator will schedule a home visit to ensure a safe environment.',
          },
          {
            title: 'Step 3: Meet & Greet',
            description:
              'Spend time bonding with the animal at our center. Once approved, complete the adoption agreement.',
          },
        ].map((step) => (
          <div key={step.title} className="rounded-2xl border border-primary/10 bg-secondary p-6">
            <h4 className="text-lg font-semibold text-primary">{step.title}</h4>
            <p className="mt-3 leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Adopt;

