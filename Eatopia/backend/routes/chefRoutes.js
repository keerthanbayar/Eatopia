const express = require('express');
const router = express.Router();
const Chef = require('../models/Chef');
const { authMiddleware, requireRole } = require('../middleware/authMiddleware');

// Get all chefs
router.get('/', async (req, res) => {
  try {
    res.json(await Chef.find().sort({ createdAt: -1 }));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch chefs', message: error.message });
  }
});

// Get chef profile (authenticated)
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    res.json({ message: 'Get chef profile - TODO: Implement', user: req.user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get profile', message: error.message });
  }
});

// Create chef (admin only)
router.post('/', authMiddleware, requireRole(['admin']), async (req, res) => {
  try {
    const chef = await Chef.create(req.body);
    res.status(201).json(chef);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create chef', message: error.message });
  }
});

// Update chef
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const chef = await Chef.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!chef) return res.status(404).json({ error: 'Chef not found' });
    res.json(chef);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update chef', message: error.message });
  }
});

// Delete chef (admin only)
router.delete('/:id', authMiddleware, requireRole(['admin']), async (req, res) => {
  try {
    const chef = await Chef.findByIdAndDelete(req.params.id);
    if (!chef) return res.status(404).json({ error: 'Chef not found' });
    res.json({ message: 'Chef deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete chef', message: error.message });
  }
});

module.exports = router;