const Donation = require('../models/Donation');
const { successResponse } = require('../utils/apiResponse');

const createDonation = async (req, res, next) => {
  try {
    const payload = {
      ...req.body,
    };
    if (req.user) {
      payload.donor = req.user._id;
      if (!payload.donorName) payload.donorName = req.user.fullName;
      if (!payload.donorEmail) payload.donorEmail = req.user.email;
      if (!payload.donorPhone && req.user.phone) payload.donorPhone = req.user.phone;
    }
    const donation = await Donation.create(payload);
    return successResponse(res, { donation }, 'Donation recorded. Thank you!', 201);
  } catch (error) {
    return next(error);
  }
};

const getDonationHistory = async (req, res, next) => {
  try {
    const donations = await Donation.find({ donor: req.user._id }).sort({ createdAt: -1 });
    return successResponse(res, { donations });
  } catch (error) {
    return next(error);
  }
};

const getAllDonations = async (req, res, next) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    return successResponse(res, { donations });
  } catch (error) {
    return next(error);
  }
};

const getDonationStats = async (req, res, next) => {
  try {
    const [stats] = await Donation.aggregate([
      {
        $group: {
          _id: null,
          totalAmount: { $sum: '$amount' },
          totalDonations: { $sum: 1 },
        },
      },
    ]);

    return successResponse(
      res,
      {
        stats: stats || { totalAmount: 0, totalDonations: 0 },
      },
      'Donation statistics'
    );
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createDonation,
  getDonationHistory,
  getAllDonations,
  getDonationStats,
};

