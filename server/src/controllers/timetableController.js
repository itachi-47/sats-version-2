const { z } = require('zod');
const Timetable = require('../models/Timetable');

const createSchema = z.object({
  batchId: z.string().min(1),
  semester: z.string().optional(),
  schedule: z.any(),
  meta: z.any().optional()
});

async function list(req, res) {
  const timetables = await Timetable.find().sort({ createdAt: -1 }).limit(50);
  return res.json({ timetables });
}

async function getById(req, res) {
  const timetable = await Timetable.findById(req.params.id);
  if (!timetable) return res.status(404).json({ error: 'NotFound', message: 'Timetable not found' });
  return res.json({ timetable });
}

async function create(req, res) {
  const body = createSchema.parse(req.body);
  const timetable = await Timetable.create({
    batchId: body.batchId,
    semester: body.semester || '',
    schedule: body.schedule,
    meta: body.meta || {},
    generatedBy: req.user?._id
  });
  return res.status(201).json({ timetable });
}

// Stub generator (replace later with real constraint solver)
const generateSchema = z.object({
  batchId: z.string().min(1),
  semester: z.string().optional(),
  inputs: z.any().optional()
});

async function generate(req, res) {
  const body = generateSchema.parse(req.body);

  const schedule = {
    Monday: [{ time: '09:00-10:00', subject: 'TBD', faculty: 'TBD', room: 'TBD', type: 'Theory' }]
  };

  const timetable = await Timetable.create({
    batchId: body.batchId,
    semester: body.semester || '',
    schedule,
    meta: { generated: true, inputs: body.inputs || null },
    generatedBy: req.user?._id
  });

  return res.status(201).json({ timetable });
}

module.exports = { list, getById, create, generate };
