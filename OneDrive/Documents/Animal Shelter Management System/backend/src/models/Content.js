const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    summary: {
      type: String,
      trim: true,
    },
    body: {
      type: String,
      required: true,
    },
    coverImage: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      enum: ['rescue_story', 'update', 'education'],
      default: 'rescue_story',
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
    },
    publishedAt: {
      type: Date,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Content', contentSchema);

