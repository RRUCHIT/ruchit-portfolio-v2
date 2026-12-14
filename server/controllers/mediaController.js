import cloudinary from '../config/cloudinary.js';
import Resume from '../models/Resume.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { deleteFromCloudinary, uploadBufferToCloudinary } from '../utils/cloudinaryUpload.js';

export const uploadImageAsset = asyncHandler(async (req, res) => {
  if (!req.file) { res.status(400); throw new Error('No image file provided.'); }
  const result = await uploadBufferToCloudinary(req.file.buffer, {
    folder: 'ruchit-portfolio/images',
    resourceType: 'image',
    transformation: [{ quality: 'auto:good', fetch_format: 'auto' }],
  });
  res.status(201).json({
    success: true,
    asset: { url: result.secure_url, publicId: result.public_id, width: result.width, height: result.height, bytes: result.bytes, format: result.format },
  });
});

export const listMediaAssets = asyncHandler(async (_req, res) => {
  const result = await cloudinary.api.resources({ type: 'upload', prefix: 'ruchit-portfolio/', max_results: 100 });
  res.json({
    success: true,
    assets: result.resources.map((r) => ({
      publicId: r.public_id, url: r.secure_url, format: r.format, bytes: r.bytes, width: r.width, height: r.height, createdAt: r.created_at,
    })),
  });
});

export const deleteMediaAsset = asyncHandler(async (req, res) => {
  const { publicId, resourceType = 'image' } = req.body;
  if (!publicId) { res.status(400); throw new Error('publicId is required.'); }
  await deleteFromCloudinary(publicId, resourceType);
  res.json({ success: true, message: 'Asset deleted from Cloudinary.' });
});

export const uploadResumePdf = asyncHandler(async (req, res) => {
  if (!req.file) { res.status(400); throw new Error('No PDF file provided.'); }
  const { label = 'Resume', slug, isPrimary = 'false' } = req.body;
  const normalizedSlug = (slug || label).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4);
  const result = await uploadBufferToCloudinary(req.file.buffer, { folder: 'ruchit-portfolio/resumes', resourceType: 'raw' });
  const makePrimary = isPrimary === 'true' || isPrimary === true;
  if (makePrimary) await Resume.updateMany({}, { $set: { isPrimary: false } });
  const count = await Resume.countDocuments();
  const resume = await Resume.create({
    label, slug: normalizedSlug, fileUrl: result.secure_url, publicId: result.public_id,
    fileName: req.file.originalname, fileSize: req.file.size, isPrimary: makePrimary, order: count,
  });
  res.status(201).json({ success: true, resume });
});
