import Profile from '../models/Profile.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getProfile = asyncHandler(async (_req, res) => {
  const profile = await Profile.findOne();
  if (!profile) { res.status(404); throw new Error('Profile not initialized. Run seed script.'); }
  res.json({ success: true, profile });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const profile = await Profile.findOneAndUpdate({}, req.body, { new: true, upsert: true, runValidators: true });
  res.json({ success: true, profile });
});
