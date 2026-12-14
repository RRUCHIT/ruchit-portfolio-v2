import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    fileUrl: { type: String, required: true, trim: true },
    publicId: { type: String, default: '', trim: true },
    fileName: { type: String, required: true, trim: true },
    fileSize: { type: Number, default: 0 },
    isPrimary: { type: Boolean, default: false },
    isVisible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

resumeSchema.index({ isPrimary: -1, order: 1 });

export default mongoose.model('Resume', resumeSchema);
