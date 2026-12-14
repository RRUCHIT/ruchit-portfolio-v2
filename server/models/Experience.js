import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, required: true, trim: true },
    organization: { type: String, required: true, trim: true },
    type: { type: String, enum: ['Experience', 'Training', 'Position'], default: 'Experience' },
    location: { type: String, default: '', trim: true },
    startDate: { type: String, required: true, trim: true },
    endDate: { type: String, default: 'Present', trim: true },
    current: { type: Boolean, default: false },
    highlights: [{ type: String, trim: true }],
    isVisible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Experience', experienceSchema);
