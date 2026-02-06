import { Link } from 'react-router-dom';
import { formatDate } from '../utils/formatters.js';

const categoryColors = {
  rescue_story: 'bg-red-100 text-red-700',
  update: 'bg-primary/10 text-primary',
  education: 'bg-slate-200 text-slate-700',
};

const ContentCard = ({ story }) => {
  const badgeClass = categoryColors[story.category] || 'bg-slate-200 text-slate-700';
  const storySlug = story.slug || story._id;
  return (
    <Link to={`/stories/${encodeURIComponent(storySlug)}`} className="group h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm transition group-hover:-translate-y-1 group-hover:shadow-lg">
        <div className="relative aspect-video overflow-hidden bg-slate-100">
          {story.coverImage ? (
            <img
              src={story.coverImage}
              alt={story.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-primary/50">No Image</div>
          )}
          <span
            className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold uppercase ${badgeClass}`}
          >
            {story.category.replace('_', ' ')}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-xl font-semibold text-primary">{story.title}</h3>
          <p className="mt-3 text-sm text-slate-600">{story.summary}</p>
          <span className="mt-auto text-xs uppercase tracking-wide text-slate-400">
            {formatDate(story.publishedAt)}
          </span>
        </div>
      </article>
    </Link>
  );
};

export default ContentCard;

