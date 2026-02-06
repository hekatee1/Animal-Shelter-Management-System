const Joi = require('joi');

const contentBase = {
  title: Joi.string().min(5).required(),
  slug: Joi.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).allow('', null),
  summary: Joi.string().allow('', null),
  body: Joi.string().required(),
  coverImage: Joi.string().uri().allow('', null),
  category: Joi.string().valid('rescue_story', 'update', 'education'),
  isPublished: Joi.boolean(),
  publishedAt: Joi.date().allow(null),
  tags: Joi.array().items(Joi.string().trim()),
};

const createContentSchema = Joi.object({
  body: Joi.object(contentBase),
  params: Joi.object({}),
  query: Joi.object({}),
});

const updateContentSchema = Joi.object({
  body: Joi.object(contentBase).fork(Object.keys(contentBase), (schema) => schema.optional()),
  params: Joi.object({
    id: Joi.string().required(),
  }),
  query: Joi.object({}),
});

module.exports = {
  createContentSchema,
  updateContentSchema,
};

