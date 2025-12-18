const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema(
  {
    roomNumber: { type: String, required: true, trim: true, uppercase: true },
    capacity: { type: Number, required: true, min: 0 },
    type: { type: String, required: true, enum: ['Classroom', 'Lab', 'Seminar', 'Auditorium'] },
    equipment: { type: [String], default: [] }
  },
  { timestamps: true }
);

roomSchema.index({ roomNumber: 1 }, { unique: true });

module.exports = mongoose.model('Room', roomSchema);
