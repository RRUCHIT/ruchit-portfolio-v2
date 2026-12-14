import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    shortDescription: { type: String, required: true, trim: true },
    problem: { type: String, default: '', trim: true },
    solution: { type: String, default: '', trim: true },
    features: [{ type: String, trim: true }],
    result: { type: String, default: '', trim: true },
    techStack: [{ type: String, trim: true }],
    category: {
      type: String,
      enum: ['Full-Stack', 'Desktop', 'AI / ML', 'Frontend', 'Backend', 'Cyber Security', 'Other'],
      default: 'Full-Stack',
    },
    period: { type: String, default: '', trim: true },
    images: [{ url: { type: String, required: true }, publicId: { type: String, default: '' }, alt: { type: String, default: '' } }],
    liveUrl: { type: String, default: '', trim: true },
    githubUrl: { type: String, default: '', trim: true },
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ['published', 'draft'], default: 'published' },
    isVisible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

projectSchema.index({ featured: -1, order: 1 });
export default mongoose.model('Project', projectSchema);
