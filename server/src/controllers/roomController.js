const { z } = require('zod');
const Room = require('../models/Room');

const createSchema = z.object({
  roomNumber: z.string().min(1),
  capacity: z.number().int().min(0),
  type: z.enum(['Classroom', 'Lab', 'Seminar', 'Auditorium']),
  equipment: z.array(z.string()).optional()
});

const updateSchema = createSchema.partial();

async function list(req, res) {
  const rooms = await Room.find().sort({ roomNumber: 1 });
  return res.json({ rooms });
}

async function getById(req, res) {
  const room = await Room.findById(req.params.id);
  if (!room) return res.status(404).json({ error: 'NotFound', message: 'Room not found' });
  return res.json({ room });
}

async function create(req, res) {
  const body = createSchema.parse(req.body);
  const room = await Room.create({
    roomNumber: body.roomNumber,
    capacity: body.capacity,
    type: body.type,
    equipment: body.equipment || []
  });
  return res.status(201).json({ room });
}

async function update(req, res) {
  const body = updateSchema.parse(req.body);
  const room = await Room.findByIdAndUpdate(req.params.id, body, { new: true });
  if (!room) return res.status(404).json({ error: 'NotFound', message: 'Room not found' });
  return res.json({ room });
}

async function remove(req, res) {
  const room = await Room.findByIdAndDelete(req.params.id);
  if (!room) return res.status(404).json({ error: 'NotFound', message: 'Room not found' });
  return res.json({ ok: true });
}

module.exports = { list, getById, create, update, remove };
