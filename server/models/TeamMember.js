const mongoose = require('mongoose');

const teamMemberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
      trim: true
    },
    designation: {
      type: String,
      required: [true, 'Please add a designation'],
      trim: true
    },
    bio: {
      type: String,
      required: [true, 'Please add a short bio'],
      trim: true
    },
    experience: {
      type: String,
      required: [true, 'Please add years/level of experience'],
      trim: true
    },
    location: {
      type: String,
      required: [true, 'Please add a location'],
      trim: true
    },
    skills: {
      type: [String],
      default: []
    },
    techStack: {
      type: [String],
      default: []
    },
    socialLinks: {
      linkedin: {
        type: String,
        default: ''
      },
      github: {
        type: String,
        default: ''
      },
      email: {
        type: String,
        default: ''
      }
    },
    resumeUrl: {
      type: String,
      default: ''
    },
    imageUrl: {
      type: String,
      default: ''
    },
    order: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('TeamMember', teamMemberSchema);
