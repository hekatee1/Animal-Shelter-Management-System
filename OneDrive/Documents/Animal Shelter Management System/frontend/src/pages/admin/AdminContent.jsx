import { useEffect, useState } from 'react';
import SectionHeader from '../../components/SectionHeader.jsx';
import {
  fetchStories,
  createStory,
  updateStory,
  deleteStory,
  uploadStoryImage,
} from '../../services/contentService.js';
import { formatDate } from '../../utils/formatters.js';

const defaultStory = {
  title: '',
  slug: '',
  summary: '',
  body: '',
  category: 'rescue_story',
  coverImage: '',
  isPublished: true,
  publishedAt: '',
  tags: '',
};

const AdminContent = () => {
  const [stories, setStories] = useState([]);
  const [formState, setFormState] = useState(defaultStory);
  const [editingId, setEditingId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);

  const loadStories = async () => {
    try {
      const data = await fetchStories({ category: undefined, includeUnpublished: true });
      setStories(data);
    } catch (err) {
      console.error('Failed to load stories', err);
    }
  };

  useEffect(() => {
    loadStories();
  }, []);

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
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = (story) => {
    setEditingId(story._id);
    setFormState({
      title: story.title,
      slug: story.slug || '',
      summary: story.summary || '',
      body: story.body || '',
      category: story.category || 'rescue_story',
      coverImage: story.coverImage || '',
      isPublished: story.isPublished,
      publishedAt: story.publishedAt ? story.publishedAt.substring(0, 10) : '',
      tags: story.tags?.join(', ') || '',
    });
    setSelectedImage(null);
    setImagePreview(story.coverImage || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId('');
    setFormState(defaultStory);
    setSelectedImage(null);
    setImagePreview('');
    const fileInput = document.querySelector('input[name="coverImageFile"]');
    if (fileInput) fileInput.value = '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      let imageUrl = undefined;
      if (selectedImage) {
        imageUrl = await uploadStoryImage(selectedImage);
      }
      const payload = {
        ...formState,
        coverImage: imageUrl || formState.coverImage,
        tags: formState.tags
          ? formState.tags
              .split(',')
              .map((tag) => tag.trim())
              .filter(Boolean)
          : [],
      };

      if (editingId) {
        const updated = await updateStory(editingId, payload);
        setStories((prev) => prev.map((story) => (story._id === editingId ? updated : story)));
      } else {
        const created = await createStory(payload);
        setStories((prev) => [created, ...prev]);
      }
      handleCancelEdit();
    } catch (err) {
      console.error('Failed to save story', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this story? This action cannot be undone.');
    if (!confirmed) return;
    try {
      await deleteStory(id);
      setStories((prev) => prev.filter((story) => story._id !== id));
      if (editingId === id) {
        handleCancelEdit();
      }
    } catch (err) {
      console.error('Failed to delete story', err);
    }
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Stories"
        title="Share progress and updates"
        subtitle="Create rescue stories, updates, and educational articles."
        align="left"
      />
      <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Title</label>
            <input
              name="title"
              value={formState.title}
              onChange={handleInputChange}
              required
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Slug (optional)</label>
            <input
              name="slug"
              value={formState.slug}
              onChange={handleInputChange}
              placeholder="auto-generated if empty"
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Summary</label>
          <textarea
            name="summary"
            value={formState.summary}
            onChange={handleInputChange}
            rows={2}
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Body</label>
          <textarea
            name="body"
            value={formState.body}
            onChange={handleInputChange}
            required
            rows={6}
            className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Category</label>
            <select
              name="category"
              value={formState.category}
              onChange={handleInputChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="rescue_story">Rescue Story</option>
              <option value="update">Update</option>
              <option value="education">Education</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Cover image</label>
            <input
              type="file"
              name="coverImageFile"
              accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
              onChange={handleImageChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-secondary hover:file:bg-primary-dark"
            />
            {imagePreview && (
              <div className="mt-2">
                <img
                  src={imagePreview}
                  alt="Cover preview"
                  className="h-24 w-24 rounded-lg border border-slate-200 object-cover"
                />
                <p className="mt-1 text-xs text-slate-500">Image preview</p>
              </div>
            )}
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Published date</label>
            <input
              type="date"
              name="publishedAt"
              value={formState.publishedAt}
              onChange={handleInputChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <label className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <input
              type="checkbox"
              name="isPublished"
              checked={formState.isPublished}
              onChange={handleInputChange}
              className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
            />
            Publish immediately
          </label>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Tags (comma separated)</label>
            <input
              name="tags"
              value={formState.tags}
              onChange={handleInputChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        <div className="flex items-center justify-end gap-3">
          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500 transition hover:bg-slate-100"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-wide text-secondary transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-primary/60"
          >
            {submitting ? 'Publishing...' : editingId ? 'Update Story' : 'Publish Story'}
          </button>
        </div>
      </form>
      <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {stories.map((story) => (
            <div key={story._id} className="flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-slate-50 shadow-sm">
              {story.coverImage && (
                <img src={story.coverImage} alt={story.title} className="h-40 w-full object-cover" loading="lazy" />
              )}
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-primary">{story.title}</h3>
                    <p className="text-xs uppercase tracking-wide text-slate-500">{story.category}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                      story.isPublished ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {story.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="text-sm text-slate-600">{story.summary || 'No summary provided.'}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                  <span>{formatDate(story.publishedAt || story.createdAt)}</span>
                  <span>{story.tags?.length ? story.tags.join(', ') : 'No tags'}</span>
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(story)}
                    className="rounded-full border border-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary transition hover:bg-primary hover:text-secondary"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(story._id)}
                    className="rounded-full border border-red-300 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-600 transition hover:bg-red-600 hover:text-white"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {stories.length === 0 && (
          <div className="mt-6 rounded-2xl border border-dashed border-primary/20 bg-white p-10 text-center text-sm text-slate-500">
            No stories published yet. Use the form above to add one.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminContent;

