import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    accentPreset: { type: String, enum: ['editorial', 'royal-blue', 'indigo', 'emerald', 'violet', 'slate'], default: 'editorial' },
    primaryColor: { type: String, default: '#285D82' },
    secondaryColor: { type: String, default: '#A85F2D' },
    defaultDarkMode: { type: Boolean, default: false },
    enable3D: { type: Boolean, default: true },
    enableCustomCursor: { type: Boolean, default: true },
    showBlogSection: { type: Boolean, default: true },
    showTestimonialsSection: { type: Boolean, default: true },
    seoTitle: { type: String, default: 'Ruchit Solanki | M.Sc. IT & Full-Stack Developer (MERN)' },
    seoDescription: { type: String, default: 'Official portfolio of Ruchit Solanki — M.Sc. IT student at Dhirubhai Ambani University and MERN full-stack developer.' },
    ogImageUrl: { type: String, default: '' },
    footerText: { type: String, default: 'Built with precision by Ruchit Solanki.' },
    contactEmail: { type: String, default: 'ruchitsolanki08@gmail.com' },
  },
  { timestamps: true }
);

export default mongoose.model('Settings', settingsSchema);
