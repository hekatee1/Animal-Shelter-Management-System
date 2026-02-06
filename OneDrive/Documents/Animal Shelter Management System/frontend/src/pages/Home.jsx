import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import AnimalCard from '../components/AnimalCard.jsx';
import ContentCard from '../components/ContentCard.jsx';
import CTASection from '../components/CTASection.jsx';
import { fetchAnimals } from '../services/animalService.js';
import { fetchStories } from '../services/contentService.js';
import { mockAnimals } from '../data/mockAnimals.js';
import { mockStories } from '../data/mockStories.js';

const Home = () => {
  const [animals, setAnimals] = useState(mockAnimals);
  const [stories, setStories] = useState(mockStories);

  useEffect(() => {
    const loadAnimalsAndStories = async () => {
      try {
        const [animalData, storyData] = await Promise.allSettled([
          fetchAnimals({ status: 'available', adoptable: true }),
          fetchStories(),
        ]);

        if (animalData.status === 'fulfilled' && animalData.value.length > 0) {
          setAnimals(animalData.value);
        }
        if (storyData.status === 'fulfilled' && storyData.value.length > 0) {
          setStories(storyData.value);
        }
      } catch (error) {
        console.error('Failed to load homepage data', error);
      }
    };

    loadAnimalsAndStories();
  }, []);

  return (
    <div className="space-y-20 pb-20">
      <Hero />
      <section className="container mx-auto space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Impact"
          title="Making Kathmandu kinder for street animals"
          subtitle="Shree’s Animal Rescue Nepal runs an integrated rescue, rehabilitation, and adoption program designed for lasting impact."
        />
        <div className="grid gap-6 rounded-3xl border border-primary/10 bg-white p-8 shadow-sm lg:grid-cols-[1.2fr,0.8fr]">
          <div className="space-y-4 text-sm text-slate-700">
            <h3 className="text-2xl font-semibold text-primary">Founder spotlight</h3>
            <p className="leading-relaxed">
              Shreejana Thakuri founded Shree's Animal Rescue Nepal in 2017 after a lifelong commitment to animal
              welfare. Her work has saved over three thousand dogs, with more than 400 animals currently in care across
              three leased lands in Gokarneswar, Kathmandu.
            </p>
            <p className="leading-relaxed">
              The shelter survives on donations and fundraising, covering roughly Rs 200,000 per month in medical care
              and food. Despite repeated relocations, the team continues daily rescue operations and adoptions.
            </p>
          </div>
          <div className="flex items-start justify-start lg:justify-end">
            <Link
              to="/about#founder-story"
              className="rounded-full bg-primary px-5 py-2 text-xs font-semibold uppercase tracking-wide text-secondary transition hover:bg-primary-dark"
            >
              Read the full story
            </Link>
          </div>
        </div>
      </section>
      <section className="container mx-auto space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Adopt"
          title="Meet our adoptable companions"
          subtitle="Each animal is vaccinated, medically cleared, and ready to join a loving family."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {animals.map((animal) => (
            <AnimalCard key={animal._id} animal={animal} />
          ))}
        </div>
      </section>
      <section className="container mx-auto space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Stories"
          title="Rescue stories & updates"
          subtitle="Celebrate every victory and stay informed about our programs."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <ContentCard key={story._id} story={story} />
          ))}
        </div>
      </section>
      <CTASection />
    </div>
  );
};

export default Home;

