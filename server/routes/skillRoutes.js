const express = require('express');
const { body } = require('express-validator');
const {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill
} = require('../controllers/skillController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validationMiddleware');

const router = express.Router();

router
  .route('/')
  .get(getSkills)
  .post(
    protect,
    [
      body('name').trim().notEmpty().withMessage('Skill name is required'),
      body('category')
        .isIn(['Frontend', 'Backend', 'Database', 'Version Control', 'Cloud', 'AI', 'Others'])
        .withMessage('Invalid skill category'),
      body('percentage')
        .isInt({ min: 0, max: 100 })
        .withMessage('Percentage must be an integer between 0 and 100')
    ],
    validate,
    createSkill
  );

router
  .route('/:id')
  .put(
    protect,
    [
      body('name').optional().trim().notEmpty().withMessage('Skill name cannot be empty'),
      body('percentage')
        .optional()
        .isInt({ min: 0, max: 100 })
        .withMessage('Percentage must be an integer between 0 and 100')
    ],
    validate,
    updateSkill
  )
  .delete(protect, deleteSkill);

module.exports = router;
