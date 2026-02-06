const Joi = require('joi');

const createDonationSchema = Joi.object({
  body: Joi.object({
    donorName: Joi.string().min(2).required(),
    donorEmail: Joi.string().email().required(),
    donorPhone: Joi.string().allow('', null),
    type: Joi.string().valid('funds', 'supplies').default('funds'),
    amount: Joi.number().min(0).optional(),
    itemsDescription: Joi.string().allow('', null),
    paymentMethod: Joi.string().valid('esewa', 'khalti', 'cash', 'bank_transfer').required(),
    transactionId: Joi.string().allow('', null),
    message: Joi.string().allow('', null),
  }),
  params: Joi.object({}),
  query: Joi.object({}),
});

module.exports = {
  createDonationSchema,
};

