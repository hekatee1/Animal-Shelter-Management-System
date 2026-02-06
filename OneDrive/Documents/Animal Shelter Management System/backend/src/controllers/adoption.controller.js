const AdoptionApplication = require('../models/AdoptionApplication');
const Animal = require('../models/Animal');
const { successResponse } = require('../utils/apiResponse');

const applyForAdoption = async (req, res, next) => {
  try {
    const { animal: animalId, applicantName, applicantEmail } = req.body;
    if (!req.user && (!applicantName || !applicantEmail)) {
      return res.status(400).json({ success: false, message: 'Name and email are required for anonymous applications' });
    }
    const animal = await Animal.findById(animalId);
    if (!animal) {
      return res.status(404).json({ success: false, message: 'Animal not found' });
    }
    if (!animal.isAdoptable || animal.adoptionStatus === 'adopted') {
      return res
        .status(400)
        .json({ success: false, message: 'This animal is not currently available for adoption' });
    }
    const existingApplication = await AdoptionApplication.findOne({
      animal: animalId,
      status: { $ne: 'rejected' },
    });
    if (existingApplication) {
      return res
        .status(409)
        .json({ success: false, message: 'An active application already exists for this animal' });
    }
    const applicationData = { ...req.body };
    if (req.user) {
      applicationData.applicant = req.user._id;
    }
    const application = await AdoptionApplication.create(applicationData);
    return successResponse(res, { application }, 'Adoption application submitted', 201);
  } catch (error) {
    return next(error);
  }
};

const getMyApplications = async (req, res, next) => {
  try {
    const applications = await AdoptionApplication.find({ applicant: req.user._id })
      .populate('animal')
      .sort({ createdAt: -1 });
    return successResponse(res, { applications });
  } catch (error) {
    return next(error);
  }
};

const getAllApplications = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) filter.status = status;
    const applications = await AdoptionApplication.find(filter)
      .populate('animal')
      .populate('applicant', '-password')
      .sort({ createdAt: -1 });
    return successResponse(res, { applications });
  } catch (error) {
    return next(error);
  }
};

const updateApplicationStatus = async (req, res, next) => {
  try {
    const { status, adminNotes } = req.body;
    const application = await AdoptionApplication.findById(req.params.id).populate('animal');
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    application.status = status;
    if (adminNotes) {
      application.adminNotes = adminNotes;
    }
    await application.save();

    if (status === 'approved' && application.animal) {
      application.animal.adoptionStatus = 'adopted';
      application.animal.isAdoptable = false;
      await application.animal.save();
    }

    return successResponse(res, { application }, 'Application status updated');
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  applyForAdoption,
  getMyApplications,
  getAllApplications,
  updateApplicationStatus,
};

