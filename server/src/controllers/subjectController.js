const { z } = require('zod');
const Subject = require('../models/Subject');

const createSchema = z.object({
  code: z.string().min(1),
  name: z.string().min(1),
  type: z.enum(['Theory', 'Lab', 'Seminar', 'Project']),
  credits: z.number().int().min(0),
  frequency: z.number().int().min(0)
});

const updateSchema = createSchema.partial();

async function list(req, res) {
  const subjects = await Subject.find().sort({ code: 1 });
  return res.json({ subjects });
}

async function getById(req, res) {
  const subject = await Subject.findById(req.params.id);
  if (!subject) return res.status(404).json({ error: 'NotFound', message: 'Subject not found' });
  return res.json({ subject });
}

async function create(req, res) {
  const body = createSchema.parse(req.body);
  const subject = await Subject.create({
    code: body.code,
    name: body.name,
    type: body.type,
    credits: body.credits,
    frequency: body.frequency
  });
  return res.status(201).json({ subject });
}

async function update(req, res) {
  const body = updateSchema.parse(req.body);
  const subject = await Subject.findByIdAndUpdate(req.params.id, body, { new: true });
  if (!subject) return res.status(404).json({ error: 'NotFound', message: 'Subject not found' });
  return res.json({ subject });
}

async function remove(req, res) {
  const subject = await Subject.findByIdAndDelete(req.params.id);
  if (!subject) return res.status(404).json({ error: 'NotFound', message: 'Subject not found' });
  return res.json({ ok: true });
}

module.exports = { list, getById, create, update, remove };
