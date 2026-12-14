import express from 'express';
import { getPostBySlug, getProjectBySlug, getPublicPortfolio, getSitemapXml, trackPageView } from '../controllers/publicController.js';

const router = express.Router();
router.get('/portfolio', getPublicPortfolio);
router.get('/projects/:slug', getProjectBySlug);
router.get('/posts/:slug', getPostBySlug);
router.post('/views', trackPageView);
router.get('/sitemap.xml', getSitemapXml);
export default router;
