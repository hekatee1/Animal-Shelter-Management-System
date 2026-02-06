const Joi = require('joi');

const registerSchema = Joi.object({
  body: Joi.object({
    fullName: Joi.string().min(3).max(120).required(),
    email: Joi.string().email().trim().lowercase().required(),
    password: Joi.string().min(6).required(),
    phone: Joi.string().allow('', null),
    address: Joi.string().allow('', null),
    role: Joi.string().valid('visitor'),
  }),
  params: Joi.object({}),
  query: Joi.object({}),
});

const loginSchema = Joi.object({
  body: Joi.object({
    email: Joi.string().email().trim().lowercase().required(),
    password: Joi.string().required(),
  }),
  params: Joi.object({}),
  query: Joi.object({}),
});

module.exports = {
  registerSchema,
  loginSchema,
};

