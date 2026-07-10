const express = require('express');
const { body } = require('express-validator');
const {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
} = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validationMiddleware');

const router = express.Router();

router
  .route('/')
  .get(getProjects)
  .post(
    protect,
    [
      body('title').trim().notEmpty().withMessage('Project title is required'),
      body('description').trim().notEmpty().withMessage('Description is required'),
      body('category').trim().notEmpty().withMessage('Category is required'),
      body('technologyStack')
        .isArray({ min: 1 })
        .withMessage('At least one technology stack item is required')
    ],
    validate,
    createProject
  );

router
  .route('/:id')
  .get(getProjectById)
  .put(
    protect,
    [
      body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
      body('technologyStack')
        .optional()
        .isArray({ min: 1 })
        .withMessage('At least one technology stack item is required')
    ],
    validate,
    updateProject
  )
  .delete(protect, deleteProject);

module.exports = router;
