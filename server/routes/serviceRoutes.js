const express = require('express');
const { body } = require('express-validator');
const {
  getServices,
  createService,
  updateService,
  deleteService
} = require('../controllers/serviceController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validationMiddleware');

const router = express.Router();

router
  .route('/')
  .get(getServices)
  .post(
    protect,
    [
      body('title').trim().notEmpty().withMessage('Service title is required'),
      body('description').trim().notEmpty().withMessage('Service description is required')
    ],
    validate,
    createService
  );

router
  .route('/:id')
  .put(
    protect,
    [
      body('title').optional().trim().notEmpty().withMessage('Service title cannot be empty')
    ],
    validate,
    updateService
  )
  .delete(protect, deleteService);

module.exports = router;
