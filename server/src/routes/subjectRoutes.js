const express = require('express');
const { asyncHandler } = require('../utils/asyncHandler');
const { requireAuth } = require('../middleware/requireAuth');
const { requireRole } = require('../middleware/requireRole');
const subjectController = require('../controllers/subjectController');

const router = express.Router();

router.use(requireAuth);

router.get('/', asyncHandler(subjectController.list));
router.get('/:id', asyncHandler(subjectController.getById));
router.post('/', requireRole('admin'), asyncHandler(subjectController.create));
router.patch('/:id', requireRole('admin'), asyncHandler(subjectController.update));
router.delete('/:id', requireRole('admin'), asyncHandler(subjectController.remove));

module.exports = router;
