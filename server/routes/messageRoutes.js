import express from 'express';
import { createContactMessage, deleteMessage, listMessages, replyToMessage, toggleMessageRead } from '../controllers/messageController.js';
import { protectAdmin } from '../middleware/auth.js';
import { contactLimiter } from '../middleware/rateLimiter.js';
import { validate } from '../middleware/validate.js';
import { contactMessageSchema, replyMessageSchema } from '../validators/schemas.js';

const router = express.Router();
router.post('/', contactLimiter, validate(contactMessageSchema), createContactMessage);
router.use(protectAdmin);
router.get('/', listMessages);
router.patch('/:id/read', toggleMessageRead);
router.post('/:id/reply', validate(replyMessageSchema), replyToMessage);
router.delete('/:id', deleteMessage);
export default router;
