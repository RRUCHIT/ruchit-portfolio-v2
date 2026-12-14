import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

let transporter = null;

const getTransporter = () => {
  if (!env.smtp.user || !env.smtp.pass) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.port === 465,
      auth: { user: env.smtp.user, pass: env.smtp.pass },
    });
  }
  return transporter;
};

export const sendEmail = async ({ to, subject, html, text, replyTo }) => {
  const mailer = getTransporter();
  if (!mailer) {
    console.warn('SMTP credentials not configured; skipping email send.');
    return { skipped: true };
  }
  return mailer.sendMail({ from: env.smtp.from, to, subject, text, html, replyTo });
};
