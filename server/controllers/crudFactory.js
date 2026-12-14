import { asyncHandler } from '../utils/asyncHandler.js';

export const createCrudController = (Model, options = {}) => {
  const { searchFields = ['title', 'name'], defaultSort = { order: 1, createdAt: -1 } } = options;

  return {
    list: asyncHandler(async (req, res) => {
      const { search = '', page = 1, limit = 50 } = req.query;
      const query = {};
      if (search.trim()) {
        query.$or = searchFields.map((field) => ({ [field]: { $regex: search.trim(), $options: 'i' } }));
      }
      const skip = (Number(page) - 1) * Number(limit);
      const [items, total] = await Promise.all([
        Model.find(query).sort(defaultSort).skip(skip).limit(Number(limit)),
        Model.countDocuments(query),
      ]);
      res.json({
        success: true,
        items,
        pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) },
      });
    }),
    getById: asyncHandler(async (req, res) => {
      const item = await Model.findById(req.params.id);
      if (!item) { res.status(404); throw new Error('Item not found.'); }
      res.json({ success: true, item });
    }),
    create: asyncHandler(async (req, res) => {
      const count = await Model.countDocuments();
      const item = await Model.create({ order: count, ...req.body });
      res.status(201).json({ success: true, item });
    }),
    update: asyncHandler(async (req, res) => {
      const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!item) { res.status(404); throw new Error('Item not found.'); }
      res.json({ success: true, item });
    }),
    remove: asyncHandler(async (req, res) => {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) { res.status(404); throw new Error('Item not found.'); }
      res.json({ success: true, message: 'Item deleted.' });
    }),
    toggleVisibility: asyncHandler(async (req, res) => {
      const item = await Model.findById(req.params.id);
      if (!item) { res.status(404); throw new Error('Item not found.'); }
      item.isVisible = !item.isVisible;
      await item.save();
      res.json({ success: true, item });
    }),
    reorder: asyncHandler(async (req, res) => {
      const { orderedIds } = req.body;
      await Model.bulkWrite(orderedIds.map((id, index) => ({ updateOne: { filter: { _id: id }, update: { $set: { order: index } } } })));
      res.json({ success: true, message: 'Order updated.' });
    }),
  };
};
