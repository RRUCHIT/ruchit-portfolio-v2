import express from 'express';
import { getCurrentAdmin, loginAdmin, logoutAdmin, updateSecuritySettings, verifyOtpLogin } from '../controllers/authController.js';
import { protectAdmin } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import { validate } from '../middleware/validate.js';
import { loginSchema, verifyOtpSchema } from '../validators/schemas.js';

const router = express.Router();
router.post('/login', authLimiter, validate(loginSchema), loginAdmin);
router.post('/verify-otp', authLimiter, validate(verifyOtpSchema), verifyOtpLogin);
router.post('/logout', logoutAdmin);
router.get('/me', protectAdmin, getCurrentAdmin);
router.patch('/security', protectAdmin, updateSecuritySettings);
export default router;
