import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    roleTitle: { type: String, required: true, trim: true },
    typingRoles: [{ type: String, trim: true }],
    shortPitch: { type: String, required: true, trim: true },
    bio: { type: String, required: true, trim: true },
    photoUrl: { type: String, default: '' },
    photoPublicId: { type: String, default: '' },
    email: { type: String, required: true, trim: true },
    phone: { type: String, default: '', trim: true },
    location: { type: String, default: '', trim: true },
    availabilityText: { type: String, default: 'Open to Internships & Full-Stack Roles' },
    socialLinks: {
      linkedin: { type: String, default: '' },
      github: { type: String, default: '' },
      website: { type: String, default: '' },
      tryhackme: { type: String, default: '' },
      twitter: { type: String, default: '' },
    },
    stats: {
      projectsCount: { type: Number, default: 3 },
      hackathonsCount: { type: Number, default: 3 },
      technologiesCount: { type: Number, default: 20 },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);
