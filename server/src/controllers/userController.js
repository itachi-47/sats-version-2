const bcrypt = require('bcryptjs');
const { z } = require('zod');
const User = require('../models/User');
const { assertEmailMatchesRole, normalizeEmail } = require('../utils/emailRules');

const createSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(['admin', 'faculty', 'student'])
});

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
  role: z.enum(['admin', 'faculty', 'student']).optional(),
  password: z.string().min(8).optional()
});

async function list(req, res) {
  const role = req.query.role ? String(req.query.role) : null;
  const q = req.query.q ? String(req.query.q) : null;

  const filter = {};
  if (role) filter.role = role;
  if (q) {
    filter.$or = [
      { name: { $regex: q, $options: 'i' } },
      { email: { $regex: q, $options: 'i' } }
    ];
  }

  const users = await User.find(filter).select('-passwordHash').sort({ createdAt: -1 }).limit(200);
  return res.json({ users });
}

async function create(req, res) {
  const body = createSchema.parse(req.body);
  const email = normalizeEmail(body.email);

  assertEmailMatchesRole(email, body.role);

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(409).json({ error: 'Conflict', message: 'Email already in use' });
  }

  const passwordHash = await bcrypt.hash(body.password, 10);

  const user = await User.create({
    name: body.name,
    email,
    role: body.role,
    passwordHash
  });

  return res.status(201).json({ user: user.toJSON() });
}

async function update(req, res) {
  const body = updateSchema.parse(req.body);

  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'NotFound', message: 'User not found' });
  }

  const nextRole = body.role || user.role;
  const nextEmail = body.email ? normalizeEmail(body.email) : user.email;

  assertEmailMatchesRole(nextEmail, nextRole);

  if (body.email && nextEmail !== user.email) {
    const existing = await User.findOne({ email: nextEmail });
    if (existing) {
      return res.status(409).json({ error: 'Conflict', message: 'Email already in use' });
    }
    user.email = nextEmail;
  }

  if (body.name) user.name = body.name;
  if (body.role) user.role = body.role;

  if (body.password) {
    user.passwordHash = await bcrypt.hash(body.password, 10);
  }

  await user.save();

  return res.json({ user: user.toJSON() });
}

async function remove(req, res) {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ error: 'NotFound', message: 'User not found' });
  return res.json({ ok: true });
}

module.exports = { list, create, update, remove };
