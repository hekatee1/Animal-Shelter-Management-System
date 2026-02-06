const successResponse = (res, data = {}, message = 'Success', status = 200) =>
  res.status(status).json({
    success: true,
    message,
    data,
  });

const paginatedResponse = (res, data, pagination, message = 'Success', status = 200) =>
  res.status(status).json({
    success: true,
    message,
    data,
    pagination,
  });

module.exports = {
  successResponse,
  paginatedResponse,
};

