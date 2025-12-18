const express = require('express');
const { asyncHandler } = require('../utils/asyncHandler');
const { requireAuth } = require('../middleware/requireAuth');
const { requireRole } = require('../middleware/requireRole');
const userController = require('../controllers/userController');

const router = express.Router();

router.use(requireAuth);
router.use(requireRole('admin'));

router.get('/', asyncHandler(userController.list));
router.post('/', asyncHandler(userController.create));
router.patch('/:id', asyncHandler(userController.update));
router.delete('/:id', asyncHandler(userController.remove));

module.exports = router;
