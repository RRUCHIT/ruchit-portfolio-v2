import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    coverImageUrl: { type: String, default: '' },
    coverImagePublicId: { type: String, default: '' },
    tags: [{ type: String, trim: true }],
    status: { type: String, enum: ['published', 'draft'], default: 'draft' },
    isVisible: { type: Boolean, default: true },
    publishedAt: { type: Date },
    readingTime: { type: String, default: '3 min read' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Post', postSchema);
