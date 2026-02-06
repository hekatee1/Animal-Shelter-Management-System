const crypto = require('crypto');
const VolunteerProfile = require('../models/VolunteerProfile');
const User = require('../models/User');
const { successResponse } = require('../utils/apiResponse');

const registerVolunteer = async (req, res, next) => {
  try {
    const { fullName, email, password, phone, address, areasOfInterest, availability, skills, emergencyContact } =
      req.body;

    let user = await User.findOne({ email }).select('+password');
    if (!user) {
      const generatedPassword = password || crypto.randomBytes(12).toString('base64url');
      user = await User.create({
        fullName,
        email,
        password: generatedPassword,
        phone,
        address,
        role: 'visitor',
      });
    } else {
      if (!req.user || req.user._id.toString() !== user._id.toString()) {
        return res.status(409).json({
          success: false,
          message: 'This email is already registered. Please login to continue.',
        });
      }
    }

    const profile = await VolunteerProfile.findOneAndUpdate(
      { user: user._id },
      {
        user: user._id,
        areasOfInterest,
        availability,
        skills,
        emergencyContact,
        status: 'pending',
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    const sanitizedUser = user.toObject();
    delete sanitizedUser.password;

    return successResponse(
      res,
      {
        user: sanitizedUser,
        profile,
      },
      'Volunteer registration submitted. We will follow up soon!',
      201
    );
  } catch (error) {
    return next(error);
  }
};

const getVolunteerProfiles = async (req, res, next) => {
  try {
    const profiles = await VolunteerProfile.find().populate('user', '-password').sort({ createdAt: -1 });
    return successResponse(res, { profiles });
  } catch (error) {
    return next(error);
  }
};

const updateVolunteerStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const profile = await VolunteerProfile.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true,
      }
    ).populate('user', '-password');

    if (!profile) {
      return res.status(404).json({ success: false, message: 'Volunteer profile not found' });
    }

    return successResponse(res, { profile }, 'Volunteer status updated');
  } catch (error) {
    return next(error);
  }
};

const getMyVolunteerProfile = async (req, res, next) => {
  try {
    const profile = await VolunteerProfile.findOne({ user: req.user._id }).populate('user', '-password');
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Volunteer profile not found' });
    }
    return successResponse(res, { profile });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  registerVolunteer,
  getVolunteerProfiles,
  updateVolunteerStatus,
  getMyVolunteerProfile,
};

