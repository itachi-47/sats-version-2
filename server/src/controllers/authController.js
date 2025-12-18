const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { z } = require('zod');
const User = require('../models/User');
const { assertEmailMatchesRole, normalizeEmail } = require('../utils/emailRules');

function getCookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';

  return {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    path: '/',
    maxAge: 1000 * 60 * 60 * 24 * 7
  };
}

function signToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), role: user.role, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

const registerSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
  // role is optional; for public signups we will force student.
  role: z.enum(['admin', 'faculty', 'student']).optional()
});

async function register(req, res) {
  const body = registerSchema.parse(req.body);
  const email = normalizeEmail(body.email);

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(409).json({ error: 'Conflict', message: 'Email already in use' });
  }

  const userCount = await User.countDocuments();
  const isAuthenticatedAdmin = req.user?.role === 'admin';

  // Role decision rules:
  // - First user: allow creating admin (bootstrap)
  // - If logged in as admin: allow creating any role (admin/faculty/student)
  // - Otherwise: public signup is student-only
  let role = body.role;
  if (userCount === 0) {
    role = role || 'admin';
    if (role !== 'admin') {
      return res.status(400).json({ error: 'BadRequest', message: 'First user must be admin' });
    }
  } else if (isAuthenticatedAdmin) {
    role = role || 'student';
  } else {
    role = 'student';
  }

  // Enforce institutional domains per role
  assertEmailMatchesRole(email, role);

  const passwordHash = await bcrypt.hash(body.password, 10);

  const user = await User.create({
    name: body.name,
    email,
    passwordHash,
    role
  });

  return res.status(201).json({ user: user.toJSON() });
}

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

async function login(req, res) {
  const body = loginSchema.parse(req.body);
  const email = normalizeEmail(body.email);

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized', message: 'Invalid credentials' });
  }

  const ok = await bcrypt.compare(body.password, user.passwordHash);
  if (!ok) {
    return res.status(401).json({ error: 'Unauthorized', message: 'Invalid credentials' });
  }

  const token = signToken(user);
  const cookieName = process.env.COOKIE_NAME || 'access_token';

  res.cookie(cookieName, token, getCookieOptions());

  return res.json({
    user: user.toJSON()
  });
}

async function logout(req, res) {
  const cookieName = process.env.COOKIE_NAME || 'access_token';
  res.clearCookie(cookieName, { path: '/' });
  return res.json({ ok: true });
}

async function me(req, res) {
  return res.json({ user: req.user });
}

module.exports = { register, login, logout, me };
