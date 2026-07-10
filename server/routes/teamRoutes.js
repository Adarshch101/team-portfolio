const express = require('express');
const { body } = require('express-validator');
const {
  getTeamMembers,
  getTeamMemberById,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember
} = require('../controllers/teamController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validationMiddleware');

const router = express.Router();

router
  .route('/')
  .get(getTeamMembers)
  .post(
    protect,
    [
      body('name').trim().notEmpty().withMessage('Name is required'),
      body('designation').trim().notEmpty().withMessage('Designation is required'),
      body('bio').trim().notEmpty().withMessage('Bio is required'),
      body('experience').trim().notEmpty().withMessage('Experience is required'),
      body('location').trim().notEmpty().withMessage('Location is required')
    ],
    validate,
    createTeamMember
  );

router
  .route('/:id')
  .get(getTeamMemberById)
  .put(
    protect,
    [
      body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
      body('designation').optional().trim().notEmpty().withMessage('Designation cannot be empty'),
      body('bio').optional().trim().notEmpty().withMessage('Bio cannot be empty')
    ],
    validate,
    updateTeamMember
  );

router.route('/:id').delete(protect, deleteTeamMember);

module.exports = router;
