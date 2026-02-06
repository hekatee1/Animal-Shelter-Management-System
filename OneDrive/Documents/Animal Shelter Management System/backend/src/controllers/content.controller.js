const Content = require('../models/Content');
const { successResponse } = require('../utils/apiResponse');

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

const createContent = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    if (!payload.slug && payload.title) {
      payload.slug = slugify(payload.title);
    }
    if (req.user) {
      payload.author = req.user._id;
    }
    const content = await Content.create(payload);
    return successResponse(res, { content }, 'Content created', 201);
  } catch (error) {
    return next(error);
  }
};

const getPublicContent = async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = { isPublished: true };
    if (category) filter.category = category;
    const contentList = await Content.find(filter).sort({ publishedAt: -1, createdAt: -1 });
    return successResponse(res, { content: contentList });
  } catch (error) {
    return next(error);
  }
};

const getAllContent = async (req, res, next) => {
  try {
    const { category, published } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (published !== undefined) filter.isPublished = published === 'true';
    const contentList = await Content.find(filter).sort({ createdAt: -1 });
    return successResponse(res, { content: contentList });
  } catch (error) {
    return next(error);
  }
};

const getContentBySlug = async (req, res, next) => {
  try {
    const content = await Content.findOne({ slug: req.params.slug, isPublished: true });
    if (!content) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }
    return successResponse(res, { content });
  } catch (error) {
    return next(error);
  }
};

const updateContent = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    if (payload.title && !payload.slug) {
      payload.slug = slugify(payload.title);
    }
    const content = await Content.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!content) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }
    return successResponse(res, { content }, 'Content updated');
  } catch (error) {
    return next(error);
  }
};

const deleteContent = async (req, res, next) => {
  try {
    const content = await Content.findByIdAndDelete(req.params.id);
    if (!content) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }
    return successResponse(res, {}, 'Content deleted');
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createContent,
  getPublicContent,
  getAllContent,
  getContentBySlug,
  updateContent,
  deleteContent,
};

