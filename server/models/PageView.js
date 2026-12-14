import mongoose from 'mongoose';

const pageViewSchema = new mongoose.Schema(
  {
    path: { type: String, required: true, default: '/' },
    referrer: { type: String, default: '' },
    userAgentHash: { type: String, default: '' },
  },
  { timestamps: true }
);

pageViewSchema.index({ createdAt: -1 });
export default mongoose.model('PageView', pageViewSchema);
