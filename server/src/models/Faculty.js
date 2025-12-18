const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema(
  {
    facultyId: { type: String, required: true, trim: true, uppercase: true },
    name: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: '' },
    subjects: { type: [String], default: [] },
    maxHours: { type: Number, default: 16 },
    status: { type: String, enum: ['Active', 'On Leave', 'Inactive'], default: 'Active' }
  },
  { timestamps: true }
);

facultySchema.index({ facultyId: 1 }, { unique: true });

module.exports = mongoose.model('Faculty', facultySchema);
