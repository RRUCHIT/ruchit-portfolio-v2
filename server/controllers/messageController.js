import Message from '../models/Message.js';
import Settings from '../models/Settings.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendEmail } from '../utils/email.js';

export const createContactMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;
  const saved = await Message.create({ name, email, subject: subject || 'Portfolio Contact Inquiry', message });
  const settings = await Settings.findOne();
  const ownerEmail = settings?.contactEmail || 'ruchitsolanki08@gmail.com';
  await sendEmail({
    to: ownerEmail, replyTo: email, subject: `[Portfolio] ${saved.subject} — from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    html: `<h3>New Portfolio Message</h3><p><strong>From:</strong> ${name} (${email})</p><p><strong>Subject:</strong> ${saved.subject}</p><hr /><p>${message.replace(/\n/g, '<br/>')}</p>`,
  });
  res.status(201).json({ success: true, message: 'Thank you! Your message has been sent.', id: saved._id });
});

export const listMessages = asyncHandler(async (req, res) => {
  const { search = '', status = 'all', page = 1, limit = 20 } = req.query;
  const query = {};
  if (status === 'unread') query.isRead = false;
  if (status === 'read') query.isRead = true;
  if (search.trim()) {
    query.$or = ['name', 'email', 'subject', 'message'].map((f) => ({ [f]: { $regex: search.trim(), $options: 'i' } }));
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total, unreadCount] = await Promise.all([
    Message.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Message.countDocuments(query),
    Message.countDocuments({ isRead: false }),
  ]);
  res.json({ success: true, items, unreadCount, pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) } });
});

export const toggleMessageRead = asyncHandler(async (req, res) => {
  const msg = await Message.findById(req.params.id);
  if (!msg) { res.status(404); throw new Error('Message not found.'); }
  msg.isRead = !msg.isRead;
  await msg.save();
  res.json({ success: true, item: msg });
});

export const replyToMessage = asyncHandler(async (req, res) => {
  const msg = await Message.findById(req.params.id);
  if (!msg) { res.status(404); throw new Error('Message not found.'); }
  const { subject, replyBody } = req.body;
  await sendEmail({ to: msg.email, subject, text: replyBody, html: `<p>${replyBody.replace(/\n/g, '<br/>')}</p>` });
  msg.isRead = true; msg.repliedAt = new Date(); msg.replyNote = replyBody;
  await msg.save();
  res.json({ success: true, message: 'Reply sent via email.', item: msg });
});

export const deleteMessage = asyncHandler(async (req, res) => {
  const msg = await Message.findByIdAndDelete(req.params.id);
  if (!msg) { res.status(404); throw new Error('Message not found.'); }
  res.json({ success: true, message: 'Message deleted.' });
});
