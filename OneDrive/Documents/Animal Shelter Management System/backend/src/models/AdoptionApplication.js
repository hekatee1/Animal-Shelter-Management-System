const mongoose = require('mongoose');

const adoptionApplicationSchema = new mongoose.Schema(
  {
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    applicantName: {
      type: String,
      trim: true,
    },
    applicantEmail: {
      type: String,
      trim: true,
      lowercase: true,
    },
    animal: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Animal',
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    reasonForAdoption: {
      type: String,
      required: true,
      trim: true,
    },
    householdInformation: {
      type: String,
      trim: true,
    },
    contactNumber: {
      type: String,
      required: true,
      trim: true,
      match: [/^\+977\d{10}$/, 'Please enter a valid Nepal mobile number (+977 followed by 10 digits)'],
    },
    preferredVisitDate: {
      type: Date,
    },
    adminNotes: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AdoptionApplication', adoptionApplicationSchema);

