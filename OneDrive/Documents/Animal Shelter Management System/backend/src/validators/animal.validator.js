const Joi = require('joi');

const animalBase = {
  name: Joi.string().min(2).max(120).required(),
  species: Joi.string().max(60).optional(),
  breed: Joi.string().allow('', null),
  age: Joi.number().min(0).max(40).allow(null),
  gender: Joi.string().valid('male', 'female', 'unknown'),
  healthStatus: Joi.string().allow('', null),
  vaccinationStatus: Joi.string().allow('', null),
  description: Joi.string().allow('', null),
  rescueDate: Joi.date().required(),
  rescueLocation: Joi.string().allow('', null),
  adoptionStatus: Joi.string().valid('available', 'pending', 'adopted', 'permanent_resident'),
  isAdoptable: Joi.boolean(),
  profileImage: Joi.string().uri().allow('', null).optional(),
  gallery: Joi.array().items(
    Joi.object({
      url: Joi.string().uri().required(),
      caption: Joi.string().allow('', null),
    })
  ),
  specialNeeds: Joi.string().allow('', null),
  fosterNotes: Joi.string().allow('', null),
};

const createAnimalSchema = Joi.object({
  body: Joi.object(animalBase),
  params: Joi.object({}),
  query: Joi.object({}),
});

const updateAnimalSchema = Joi.object({
  body: Joi.object(animalBase).fork(Object.keys(animalBase), (schema) => schema.optional()),
  params: Joi.object({
    id: Joi.string().required(),
  }),
  query: Joi.object({}),
});

module.exports = {
  createAnimalSchema,
  updateAnimalSchema,
};

