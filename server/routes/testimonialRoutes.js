const express = require('express');
const { body } = require('express-validator');
const {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial
} = require('../controllers/testimonialController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validationMiddleware');

const router = express.Router();

router
  .route('/')
  .get(getTestimonials)
  .post(
    protect,
    [
      body('name').trim().notEmpty().withMessage('Client name is required'),
      body('company').trim().notEmpty().withMessage('Company is required'),
      body('review').trim().notEmpty().withMessage('Review content is required'),
      body('rating')
        .isInt({ min: 1, max: 5 })
        .withMessage('Rating must be an integer between 1 and 5')
    ],
    validate,
    createTestimonial
  );

router
  .route('/:id')
  .put(
    protect,
    [
      body('rating')
        .optional()
        .isInt({ min: 1, max: 5 })
        .withMessage('Rating must be an integer between 1 and 5')
    ],
    validate,
    updateTestimonial
  )
  .delete(protect, deleteTestimonial);

module.exports = router;
