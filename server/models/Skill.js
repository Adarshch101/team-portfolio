const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a skill name'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Please choose a category'],
      enum: ['Frontend', 'Backend', 'Database', 'Version Control', 'Cloud', 'AI', 'Others']
    },
    percentage: {
      type: Number,
      required: [true, 'Please add a percentage'],
      min: [0, 'Percentage cannot be less than 0'],
      max: [100, 'Percentage cannot exceed 100']
    },
    level: {
      type: String,
      default: 'Intermediate'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', skillSchema);
