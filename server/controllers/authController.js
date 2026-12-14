import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import Admin from '../models/Admin.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getCookieOptions, signAdminToken } from '../utils/generateToken.js';
import { sendEmail } from '../utils/email.js';

export const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+passwordHash');
  if (!admin || !(await admin.comparePassword(password))) {
    res.status(401);
    throw new Error('Invalid email or password.');
  }

  if (admin.twoFactorEnabled) {
    const otp = String(crypto.randomInt(100000, 999999));
    admin.otpCode = await bcrypt.hash(otp, 10);
    admin.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
    await admin.save();

    await sendEmail({
      to: admin.email,
      subject: 'Your Portfolio Admin Login OTP',
      text: `Your one-time verification code is ${otp}. It expires in 10 minutes.`,
      html: `<p>Your one-time verification code is <strong>${otp}</strong>. It expires in 10 minutes.</p>`,
    });

    return res.json({ success: true, requiresOtp: true, message: 'OTP sent to your admin email.' });
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  const token = signAdminToken(admin._id);
  res.cookie('admin_token', token, getCookieOptions());
  res.json({
    success: true,
    requiresOtp: false,
    admin: { id: admin._id, name: admin.name, email: admin.email, twoFactorEnabled: admin.twoFactorEnabled },
  });
});

export const verifyOtpLogin = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;
  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+otpCode +otpExpiresAt');
  if (!admin || !admin.otpCode || !admin.otpExpiresAt || admin.otpExpiresAt < new Date()) {
    res.status(401);
    throw new Error('OTP expired or invalid.');
  }
  const valid = await bcrypt.compare(otp, admin.otpCode);
  if (!valid) {
    res.status(401);
    throw new Error('Incorrect OTP.');
  }
  admin.otpCode = undefined;
  admin.otpExpiresAt = undefined;
  admin.lastLoginAt = new Date();
  await admin.save();

  const token = signAdminToken(admin._id);
  res.cookie('admin_token', token, getCookieOptions());
  res.json({
    success: true,
    admin: { id: admin._id, name: admin.name, email: admin.email, twoFactorEnabled: admin.twoFactorEnabled },
  });
});

export const logoutAdmin = asyncHandler(async (_req, res) => {
  const opts = getCookieOptions();
  res.clearCookie('admin_token', { ...opts, maxAge: 0 });
  res.json({ success: true, message: 'Logged out successfully.' });
});

export const getCurrentAdmin = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      twoFactorEnabled: req.admin.twoFactorEnabled,
      lastLoginAt: req.admin.lastLoginAt,
    },
  });
});

export const updateSecuritySettings = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword, twoFactorEnabled } = req.body;
  const admin = await Admin.findById(req.admin._id).select('+passwordHash');
  if (typeof twoFactorEnabled === 'boolean') admin.twoFactorEnabled = twoFactorEnabled;

  if (newPassword) {
    if (!currentPassword || !(await admin.comparePassword(currentPassword))) {
      res.status(400);
      throw new Error('Current password is incorrect.');
    }
    if (newPassword.length < 8) {
      res.status(400);
      throw new Error('New password must be at least 8 characters.');
    }
    admin.passwordHash = await bcrypt.hash(newPassword, 12);
  }

  await admin.save();
  res.json({ success: true, message: 'Security settings updated.', twoFactorEnabled: admin.twoFactorEnabled });
});
