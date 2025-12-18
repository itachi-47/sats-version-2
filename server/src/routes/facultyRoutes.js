const express = require('express');
const { asyncHandler } = require('../utils/asyncHandler');
const { requireAuth } = require('../middleware/requireAuth');
const { requireRole } = require('../middleware/requireRole');
const facultyController = require('../controllers/facultyController');

const router = express.Router();

router.use(requireAuth);

router.get('/', asyncHandler(facultyController.list));
router.get('/:id', asyncHandler(facultyController.getById));
router.post('/', requireRole('admin'), asyncHandler(facultyController.create));
router.patch('/:id', requireRole('admin'), asyncHandler(facultyController.update));
router.delete('/:id', requireRole('admin'), asyncHandler(facultyController.remove));

module.exports = router;
