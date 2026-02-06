const Joi = require('joi');

const registerVolunteerSchema = Joi.object({
  body: Joi.object({
    fullName: Joi.string().min(3).max(120).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).optional(),
    phone: Joi.string().allow('', null),
    address: Joi.string().allow('', null),
    areasOfInterest: Joi.array().items(Joi.string().trim()).min(1).required(),
    availability: Joi.string().allow('', null),
    skills: Joi.string().allow('', null),
    emergencyContact: Joi.object({
      name: Joi.string().required(),
      phone: Joi.string().required(),
      relation: Joi.string().allow('', null),
    }).required(),
  }),
  params: Joi.object({}),
  query: Joi.object({}),
});

const updateVolunteerStatusSchema = Joi.object({
  body: Joi.object({
    status: Joi.string().valid('pending', 'active', 'inactive').required(),
  }),
  params: Joi.object({
    id: Joi.string().required(),
  }),
  query: Joi.object({}),
});

module.exports = {
  registerVolunteerSchema,
  updateVolunteerStatusSchema,
};

