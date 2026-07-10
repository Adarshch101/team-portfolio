const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema(
  {
    teamName: {
      type: String,
      required: true,
      default: 'DevTriad Studio'
    },
    teamTagline: {
      type: String,
      required: true,
      default: 'Transforming Ideas Into Scalable High-Performance Digital Products'
    },
    heroIntroduction: {
      type: String,
      required: true,
      default: 'A premium collective of three senior full-stack engineers and UI/UX designers specialized in the MERN Stack, AI integrations, and cloud architectures.'
    },
    contactEmail: {
      type: String,
      required: true,
      default: 'hello@devtriad.com'
    },
    contactPhone: {
      type: String,
      required: true,
      default: '+1 (555) 867-5309'
    },
    contactLocation: {
      type: String,
      required: true,
      default: 'San Francisco, CA & Remote'
    },
    companyProfileUrl: {
      type: String,
      default: ''
    },
    socialLinks: {
      linkedin: {
        type: String,
        default: 'https://linkedin.com'
      },
      github: {
        type: String,
        default: 'https://github.com'
      },
      twitter: {
        type: String,
        default: 'https://twitter.com'
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Setting', settingSchema);
