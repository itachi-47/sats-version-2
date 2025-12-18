const express = require('express');
const { asyncHandler } = require('../utils/asyncHandler');
const { requireAuth } = require('../middleware/requireAuth');
const { requireRole } = require('../middleware/requireRole');
const User = require('../models/User');
const authController = require('../controllers/authController');

const router = express.Router();

// Register rule:
// - If there are no users, allow creating the first user (bootstrap admin)
// - If role is admin/faculty, require admin auth
// - Otherwise allow public signup (student-only; controller enforces role/domain)
router.post(
  '/register',
  asyncHandler(async (req, res, next) => {
    const count = await User.countDocuments();
    if (count === 0) return next();

    const requestedRole = String(req.body?.role || '').toLowerCase();
    const wantsPrivilegedRole = requestedRole === 'admin' || requestedRole === 'faculty';

    if (wantsPrivilegedRole) {
      return requireAuth(req, res, () => requireRole('admin')(req, res, next));
    }

    return next();
  }),
  asyncHandler(authController.register)
);

router.post('/login', asyncHandler(authController.login));
router.post('/logout', asyncHandler(authController.logout));
router.get('/me', requireAuth, asyncHandler(authController.me));

module.exports = router;
