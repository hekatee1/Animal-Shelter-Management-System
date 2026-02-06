const validate = (schema) => (req, res, next) => {
  const payload = {
    body: req.body,
    params: req.params,
    query: req.query,
  };

  const { error, value } = schema.validate(payload, { abortEarly: false, allowUnknown: true });

  if (error) {
    return res.status(422).json({
      success: false,
      message: 'Validation failed',
      errors: error.details.map((detail) => ({
        message: detail.message,
        path: detail.path.join('.'),
      })),
    });
  }

  req.body = value.body;
  req.params = value.params;
  req.query = value.query;
  return next();
};

module.exports = validate;

