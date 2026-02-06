const mongoose = require('mongoose');

const animalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    species: {
      type: String,
      default: 'Dog',
      trim: true,
    },
    breed: {
      type: String,
      trim: true,
    },
    age: {
      type: Number,
      min: 0,
    },
    gender: {
      type: String,
      enum: ['male', 'female', 'unknown'],
      default: 'unknown',
    },
    healthStatus: {
      type: String,
      trim: true,
      default: 'Under evaluation',
    },
    vaccinationStatus: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    rescueDate: {
      type: Date,
      required: true,
    },
    rescueLocation: {
      type: String,
      trim: true,
    },
    adoptionStatus: {
      type: String,
      enum: ['available', 'pending', 'adopted', 'permanent_resident'],
      default: 'available',
    },
    isAdoptable: {
      type: Boolean,
      default: true,
    },
    profileImage: {
      type: String,
      trim: true,
    },
    gallery: [
      {
        url: { type: String, trim: true },
        caption: { type: String, trim: true },
      },
    ],
    specialNeeds: {
      type: String,
      trim: true,
    },
    fosterNotes: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Animal', animalSchema);

