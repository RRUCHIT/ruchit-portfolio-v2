import express from 'express';
import { protectAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { reorderSchema } from '../validators/schemas.js';
import { getDashboardStats } from '../controllers/analyticsController.js';
import { getProfile, updateProfile } from '../controllers/profileController.js';
import { getSettings, updateSettings } from '../controllers/settingsController.js';
import { createCrudController } from '../controllers/crudFactory.js';

import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Education from '../models/Education.js';
import Experience from '../models/Experience.js';
import Achievement from '../models/Achievement.js';
import Certificate from '../models/Certificate.js';
import Post from '../models/Post.js';
import Testimonial from '../models/Testimonial.js';
import Resume from '../models/Resume.js';

const router = express.Router();
router.use(protectAdmin);

router.get('/analytics', getDashboardStats);
router.route('/profile').get(getProfile).put(updateProfile);
router.route('/settings').get(getSettings).put(updateSettings);

const mountResource = (path, Model, searchFields) => {
  const ctrl = createCrudController(Model, { searchFields });
  router.route(`/${path}`).get(ctrl.list).post(ctrl.create);
  router.patch(`/${path}/reorder`, validate(reorderSchema), ctrl.reorder);
  router.patch(`/${path}/:id/visibility`, ctrl.toggleVisibility);
  router.route(`/${path}/:id`).get(ctrl.getById).put(ctrl.update).delete(ctrl.remove);
};

mountResource('projects', Project, ['title', 'shortDescription', 'category']);
mountResource('skills', Skill, ['name', 'group']);
mountResource('education', Education, ['institution', 'degree', 'field']);
mountResource('experience', Experience, ['role', 'organization']);
mountResource('achievements', Achievement, ['title', 'category', 'issuer']);
mountResource('certificates', Certificate, ['title', 'issuer']);
mountResource('posts', Post, ['title', 'excerpt']);
mountResource('testimonials', Testimonial, ['name', 'organization', 'quote']);
mountResource('resumes', Resume, ['label', 'fileName']);
export default router;
