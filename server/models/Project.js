const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a project title'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Please add a project description'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Please add a project category'],
      trim: true
    },
    technologyStack: {
      type: [String],
      required: [true, 'Please specify technology stack']
    },
    features: {
      type: [String],
      default: []
    },
    images: {
      type: [String],
      default: []
    },
    githubLink: {
      type: String,
      default: ''
    },
    liveDemo: {
      type: String,
      default: ''
    },
    clientName: {
      type: String,
      default: ''
    },
    duration: {
      type: String,
      default: ''
    },
    role: {
      type: String,
      default: ''
    },
    status: {
      type: String,
      enum: ['Completed', 'In Progress', 'Planned'],
      default: 'Completed'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);
