const express = require('express');
const { body } = require('express-validator');
const {
  getContacts,
  createContact,
  updateContactStatus,
  deleteContact
} = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validationMiddleware');

const router = express.Router();

router
  .route('/')
  .get(protect, getContacts)
  .post(
    [
      body('name').trim().notEmpty().withMessage('Name is required'),
      body('email').isEmail().withMessage('Please provide a valid email'),
      body('message').trim().notEmpty().withMessage('Message content is required')
    ],
    validate,
    createContact
  );

router
  .route('/:id')
  .put(
    protect,
    [
      body('status')
        .isIn(['unread', 'read', 'replied'])
        .withMessage('Status must be unread, read, or replied')
    ],
    validate,
    updateContactStatus
  )
  .delete(protect, deleteContact);

module.exports = router;
