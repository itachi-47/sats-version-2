function requireRole(...allowedRoles) {
  const allowed = new Set(allowedRoles);

  return function roleGuard(req, res, next) {
    const role = req.user?.role;

    if (!role) {
      return res.status(401).json({ error: 'Unauthorized', message: 'Missing user role' });
    }

    if (!allowed.has(role)) {
      return res.status(403).json({ error: 'Forbidden', message: 'Insufficient role' });
    }

    return next();
  };
}

module.exports = { requireRole };
