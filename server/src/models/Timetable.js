const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema(
  {
    batchId: { type: String, required: true, trim: true },
    semester: { type: String, default: '' },
    generatedAt: { type: Date, default: Date.now },
    generatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    schedule: { type: mongoose.Schema.Types.Mixed, required: true },
    meta: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Timetable', timetableSchema);
