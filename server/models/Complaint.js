const mongoose = require('mongoose');

/**
 * Complaint Schema - stores sustainability complaints with AI analysis
 */
const complaintSchema = new mongoose.Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false, // Optional for legacy compatibility
    },
    title: {
      type: String,
      required: [true, 'Complaint title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Complaint description is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    image: {
      type: String,
      default: null,
    },
    // AI-generated fields
    category: {
      type: String,
      enum: ['Water Waste', 'Energy Waste', 'Waste Management', 'Cleanliness Issue', 'Infrastructure Damage', 'Other'],
      default: 'Other',
    },
    priority: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: 'Medium',
    },
    impact: {
      type: String,
      default: '',
    },
    recommendation: {
      type: String,
      default: '',
    },
    reason: {
      type: String,
      default: '',
    },
    // Complaint lifecycle status
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Resolved'],
      default: 'Pending',
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt automatically
  }
);

module.exports = mongoose.model('Complaint', complaintSchema);
