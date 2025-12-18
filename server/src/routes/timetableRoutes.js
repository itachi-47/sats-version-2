const express = require('express');
const { asyncHandler } = require('../utils/asyncHandler');
const { requireAuth } = require('../middleware/requireAuth');
const { requireRole } = require('../middleware/requireRole');
const timetableController = require('../controllers/timetableController');

const router = express.Router();

router.use(requireAuth);

router.get('/', asyncHandler(timetableController.list));
router.get('/:id', asyncHandler(timetableController.getById));
router.post('/', requireRole('admin', 'faculty'), asyncHandler(timetableController.create));
router.post('/generate', requireRole('admin', 'faculty'), asyncHandler(timetableController.generate));

module.exports = router;
