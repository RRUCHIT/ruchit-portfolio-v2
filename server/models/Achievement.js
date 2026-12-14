import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, enum: ['Hackathon', 'Competition', 'Badge', 'Club', 'Other'], default: 'Hackathon' },
    issuer: { type: String, default: '', trim: true },
    date: { type: String, default: '', trim: true },
    description: { type: String, default: '', trim: true },
    link: { type: String, default: '', trim: true },
    isVisible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Achievement', achievementSchema);
