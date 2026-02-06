import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader.jsx';
import { fetchStoryBySlug } from '../services/contentService.js';
import { mockStories } from '../data/mockStories.js';
import { formatDate } from '../utils/formatters.js';

const StoryDetail = () => {
  const { slug } = useParams();
  const [story, setStory] = useState(null);
  const [status, setStatus] = useState({ loading: true, message: '' });

  useEffect(() => {
    let isActive = true;
    const loadStory = async () => {
      setStatus({ loading: true, message: '' });
      try {
        const data = await fetchStoryBySlug(slug);
        if (!isActive) return;
        if (data) {
          setStory(data);
          setStatus({ loading: false, message: '' });
          return;
        }
      } catch (error) {
        if (!isActive) return;
      }

      const fallback = mockStories.find((item) => item.slug === slug);
      setStory(fallback || null);
      setStatus({ loading: false, message: fallback ? '' : 'Story not found.' });
    };

    loadStory();
    return () => {
      isActive = false;
    };
  }, [slug]);

  const bodyParagraphs = useMemo(() => {
    if (!story?.body) return [];
    return story.body.split(/\n{2,}/).map((paragraph) => paragraph.trim()).filter(Boolean);
  }, [story]);

  if (status.loading) {
    return (
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm text-slate-600">Loading story...</p>
      </div>
    );
  }

  if (!story) {
    return (
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Stories"
          title="Story not found"
          subtitle={status.message || 'We could not find that story.'}
          align="left"
        />
        <Link
          to="/"
          className="inline-flex rounded-full border border-primary px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary transition hover:bg-primary/10"
        >
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Story"
        title={story.title}
        subtitle={story.summary || 'Rescue updates from our shelter.'}
        align="left"
        fullWidth
      />
      <div className="space-y-6 rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
        {story.coverImage && (
          <div className="relative overflow-hidden rounded-2xl">
            <img src={story.coverImage} alt={story.title} className="w-full object-cover" />
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-wide text-slate-500">
          <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
            {story.category?.replace('_', ' ') || 'story'}
          </span>
          <span>{formatDate(story.publishedAt)}</span>
        </div>
        <div className="space-y-4 text-sm text-slate-700">
          {bodyParagraphs.length > 0
            ? bodyParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)
            : story.body && <p>{story.body}</p>}
          {!story.body && <p>Full story details will be available soon.</p>}
        </div>
      </div>
    </div>
  );
};

export default StoryDetail;
