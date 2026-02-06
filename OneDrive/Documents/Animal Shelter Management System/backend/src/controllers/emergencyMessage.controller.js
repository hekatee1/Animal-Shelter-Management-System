const EmergencyMessage = require('../models/EmergencyMessage');
const { successResponse } = require('../utils/apiResponse');

const createEmergencyMessage = async (req, res, next) => {
  try {
    const message = await EmergencyMessage.create(req.body);
    return successResponse(res, { message }, 'Emergency message received', 201);
  } catch (error) {
    return next(error);
  }
};

const getEmergencyMessages = async (req, res, next) => {
  try {
    const messages = await EmergencyMessage.find().sort({ createdAt: -1 });
    return successResponse(res, { messages });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createEmergencyMessage,
  getEmergencyMessages,
};
