const Joi = require('joi');

const emergencyMessageSchema = Joi.object({
  body: Joi.object({
    fullName: Joi.string().min(2).max(120).required(),
    phone: Joi.string().min(7).max(20).required(),
    message: Joi.string().min(10).max(2000).required(),
  }),
  params: Joi.object({}),
  query: Joi.object({}),
});

module.exports = {
  emergencyMessageSchema,
};
