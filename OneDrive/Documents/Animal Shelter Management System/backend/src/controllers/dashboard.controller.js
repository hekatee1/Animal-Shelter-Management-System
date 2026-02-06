const Animal = require('../models/Animal');
const AdoptionApplication = require('../models/AdoptionApplication');
const Donation = require('../models/Donation');
const VolunteerProfile = require('../models/VolunteerProfile');
const { successResponse } = require('../utils/apiResponse');

const getDashboardSummary = async (req, res, next) => {
  try {
    const [animalCounts, adoptionCounts, donationTotals, volunteerCounts] = await Promise.all([
      Animal.aggregate([
        {
          $group: {
            _id: '$adoptionStatus',
            count: { $sum: 1 },
          },
        },
      ]),
      AdoptionApplication.aggregate([
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 },
          },
        },
      ]),
      Donation.aggregate([
        {
          $group: {
            _id: null,
            totalAmount: { $sum: '$amount' },
            totalDonations: { $sum: 1 },
          },
        },
      ]),
      VolunteerProfile.aggregate([
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 },
          },
        },
      ]),
    ]);

    return successResponse(res, {
      animals: animalCounts,
      adoptions: adoptionCounts,
      donations: donationTotals[0] || { totalAmount: 0, totalDonations: 0 },
      volunteers: volunteerCounts,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getDashboardSummary,
};

