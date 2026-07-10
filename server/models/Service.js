const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a service title'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Please add a service description'],
      trim: true
    },
    icon: {
      type: String,
      default: 'FaCode' // Name of React Icon to render, e.g., FaCode, FaServer, FaDatabase, FaBrain
    },
    category: {
      type: String,
      trim: true,
      default: 'Development'
    },
    order: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);
