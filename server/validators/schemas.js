import { z } from 'zod';

export const loginSchema = z.object({ email: z.string().email(), password: z.string().min(6) });
export const verifyOtpSchema = z.object({ email: z.string().email(), otp: z.string().length(6) });
export const contactMessageSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().min(2).max(150).optional(),
  message: z.string().min(10).max(3000),
});
export const replyMessageSchema = z.object({ subject: z.string().min(2).max(150), replyBody: z.string().min(5).max(5000) });
export const reorderSchema = z.object({ orderedIds: z.array(z.string().min(1)).min(1) });
