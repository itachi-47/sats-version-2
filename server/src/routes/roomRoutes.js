const express = require('express');
const { asyncHandler } = require('../utils/asyncHandler');
const { requireAuth } = require('../middleware/requireAuth');
const { requireRole } = require('../middleware/requireRole');
const roomController = require('../controllers/roomController');

const router = express.Router();

router.use(requireAuth);

router.get('/', asyncHandler(roomController.list));
router.get('/:id', asyncHandler(roomController.getById));
router.post('/', requireRole('admin'), asyncHandler(roomController.create));
router.patch('/:id', requireRole('admin'), asyncHandler(roomController.update));
router.delete('/:id', requireRole('admin'), asyncHandler(roomController.remove));

module.exports = router;
