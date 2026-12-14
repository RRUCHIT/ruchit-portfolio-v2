import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const signAdminToken = (adminId) =>
  jwt.sign({ id: adminId }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });

export const getCookieOptions = () => ({
  httpOnly: true,
  secure: env.isProd,
  sameSite: env.isProd ? 'none' : 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
});
