import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    subject: { type: String, default: 'Portfolio Inquiry', trim: true },
    message: { type: String, required: true, trim: true },
    isRead: { type: Boolean, default: false },
    repliedAt: { type: Date },
    replyNote: { type: String, default: '' },
  },
  { timestamps: true }
);

messageSchema.index({ createdAt: -1 });
export default mongoose.model('Message', messageSchema);
