import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Message from '../models/Message.js';
import PageView from '../models/PageView.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDashboardStats = asyncHandler(async (_req, res) => {
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const [totalProjects, totalSkills, totalMessages, unreadMessages, totalViews, recentMessages, dailyViews] = await Promise.all([
    Project.countDocuments(),
    Skill.countDocuments(),
    Message.countDocuments(),
    Message.countDocuments({ isRead: false }),
    PageView.countDocuments(),
    Message.find().sort({ createdAt: -1 }).limit(5),
    PageView.aggregate([
      { $match: { createdAt: { $gte: thirtyDaysAgo } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, views: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]),
  ]);
  res.json({
    success: true,
    stats: { totalProjects, totalSkills, totalMessages, unreadMessages, totalViews },
    recentMessages,
    chartData: dailyViews.map((d) => ({ date: d._id, views: d.views })),
  });
});
