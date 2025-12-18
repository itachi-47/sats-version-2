const { z } = require('zod');
const Faculty = require('../models/Faculty');

const createSchema = z.object({
  facultyId: z.string().min(1),
  name: z.string().min(1),
  department: z.string().min(1),
  designation: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  subjects: z.array(z.string()).optional(),
  maxHours: z.number().int().min(0).optional(),
  status: z.enum(['Active', 'On Leave', 'Inactive']).optional()
});

const updateSchema = createSchema.partial();

async function list(req, res) {
  const faculty = await Faculty.find().sort({ facultyId: 1 });
  return res.json({ faculty });
}

async function getById(req, res) {
  const facultyMember = await Faculty.findById(req.params.id);
  if (!facultyMember) return res.status(404).json({ error: 'NotFound', message: 'Faculty not found' });
  return res.json({ faculty: facultyMember });
}

async function create(req, res) {
  const body = createSchema.parse(req.body);
  const facultyMember = await Faculty.create(body);
  return res.status(201).json({ faculty: facultyMember });
}

async function update(req, res) {
  const body = updateSchema.parse(req.body);
  const facultyMember = await Faculty.findByIdAndUpdate(req.params.id, body, { new: true });
  if (!facultyMember) return res.status(404).json({ error: 'NotFound', message: 'Faculty not found' });
  return res.json({ faculty: facultyMember });
}

async function remove(req, res) {
  const facultyMember = await Faculty.findByIdAndDelete(req.params.id);
  if (!facultyMember) return res.status(404).json({ error: 'NotFound', message: 'Faculty not found' });
  return res.json({ ok: true });
}

module.exports = { list, getById, create, update, remove };
