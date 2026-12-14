import crypto from 'crypto';
import Profile from '../models/Profile.js';
import Resume from '../models/Resume.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Education from '../models/Education.js';
import Experience from '../models/Experience.js';
import Achievement from '../models/Achievement.js';
import Certificate from '../models/Certificate.js';
import Post from '../models/Post.js';
import Testimonial from '../models/Testimonial.js';
import Settings from '../models/Settings.js';
import PageView from '../models/PageView.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { env } from '../config/env.js';

export const getPublicPortfolio = asyncHandler(async (_req, res) => {
  const [profile, resumes, projects, skills, education, experience, achievements, certificates, posts, testimonials, settings] = await Promise.all([
    Profile.findOne(),
    Resume.find({ isVisible: true }).sort({ isPrimary: -1, order: 1 }),
    Project.find({ isVisible: true, status: 'published' }).sort({ featured: -1, order: 1 }),
    Skill.find({ isVisible: true }).sort({ group: 1, order: 1 }),
    Education.find({ isVisible: true }).sort({ order: 1 }),
    Experience.find({ isVisible: true }).sort({ order: 1 }),
    Achievement.find({ isVisible: true }).sort({ order: 1 }),
    Certificate.find({ isVisible: true }).sort({ order: 1 }),
    Post.find({ isVisible: true, status: 'published' }).select('-content').sort({ publishedAt: -1, order: 1 }),
    Testimonial.find({ isVisible: true }).sort({ order: 1 }),
    Settings.findOne(),
  ]);
  res.json({ success: true, data: { profile, resumes, projects, skills, education, experience, achievements, certificates, posts, testimonials, settings } });
});

export const getProjectBySlug = asyncHandler(async (req, res) => {
  const project = await Project.findOne({ slug: req.params.slug, isVisible: true, status: 'published' });
  if (!project) { res.status(404); throw new Error('Project not found.'); }
  res.json({ success: true, project });
});

export const getPostBySlug = asyncHandler(async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug, isVisible: true, status: 'published' });
  if (!post) { res.status(404); throw new Error('Post not found.'); }
  res.json({ success: true, post });
});

export const trackPageView = asyncHandler(async (req, res) => {
  const { path = '/', referrer = '' } = req.body || {};
  const ua = req.headers['user-agent'] || '';
  const userAgentHash = crypto.createHash('sha256').update(ua).digest('hex').slice(0, 16);
  await PageView.create({ path, referrer, userAgentHash });
  res.status(201).json({ success: true });
});

export const getSitemapXml = asyncHandler(async (_req, res) => {
  const baseUrl = env.clientUrls[0] || 'https://ruchit-portfolio.vercel.app';
  const posts = await Post.find({ isVisible: true, status: 'published' }).select('slug updatedAt');
  const urls = [
    `<url><loc>${baseUrl}/</loc><priority>1.0</priority></url>`,
    ...posts.map((p) => `<url><loc>${baseUrl}/blog/${p.slug}</loc><lastmod>${p.updatedAt.toISOString()}</lastmod><priority>0.8</priority></url>`),
  ];
  res.header('Content-Type', 'application/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`);
});
