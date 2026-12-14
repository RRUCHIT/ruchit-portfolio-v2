import express from 'express';
import { deleteMediaAsset, listMediaAssets, uploadImageAsset, uploadResumePdf } from '../controllers/mediaController.js';
import { protectAdmin } from '../middleware/auth.js';
import { uploadImage, uploadPdf } from '../middleware/upload.js';

const router = express.Router();
router.use(protectAdmin);
router.get('/', listMediaAssets);
router.post('/image', uploadImage.single('file'), uploadImageAsset);
router.post('/resume', uploadPdf.single('file'), uploadResumePdf);
router.delete('/', deleteMediaAsset);
export default router;
