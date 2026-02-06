const Joi = require('joi');

const adoptionApplicationSchema = Joi.object({
  body: Joi.object({
    animal: Joi.string().required(),
    applicantName: Joi.string().trim().allow('', null),
    applicantEmail: Joi.string().email().trim().lowercase().allow('', null),
    reasonForAdoption: Joi.string().min(10).required(),
    householdInformation: Joi.string().allow('', null),
    contactNumber: Joi.string().pattern(/^\+977\d{10}$/).required(),
    preferredVisitDate: Joi.date().greater('now').allow(null),
  }),
  params: Joi.object({}),
  query: Joi.object({}),
});

const adoptionStatusSchema = Joi.object({
  body: Joi.object({
    status: Joi.string().valid('pending', 'approved', 'rejected').required(),
    adminNotes: Joi.string().allow('', null),
  }),
  params: Joi.object({
    id: Joi.string().required(),
  }),
  query: Joi.object({}),
});

module.exports = {
  adoptionApplicationSchema,
  adoptionStatusSchema,
};

