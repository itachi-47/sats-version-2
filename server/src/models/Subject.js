const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, trim: true, uppercase: true },
    name: { type: String, required: true, trim: true },
    type: { type: String, required: true, enum: ['Theory', 'Lab', 'Seminar', 'Project'] },
    credits: { type: Number, required: true, min: 0 },
    frequency: { type: Number, required: true, min: 0 }
  },
  { timestamps: true }
);

subjectSchema.index({ code: 1 }, { unique: true });

module.exports = mongoose.model('Subject', subjectSchema);
