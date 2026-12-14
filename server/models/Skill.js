import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    group: {
      type: String,
      enum: ['Languages', 'Frontend', 'Backend', 'Databases', 'Tools', 'Core Concepts'],
      required: true,
    },
    level: { type: Number, min: 0, max: 100, default: 80 },
    iconKey: { type: String, default: 'code', trim: true },
    color: { type: String, default: '#2563EB', trim: true },
    isVisible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

skillSchema.index({ group: 1, order: 1 });
export default mongoose.model('Skill', skillSchema);
