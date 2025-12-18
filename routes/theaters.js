const express = require('express');
const router = express.Router();
const Theater = require('../models/Theater');

// Get all active theaters
router.get('/', async (req, res) => {
  try {
    const theaters = await Theater.find({ isActive: true });
    res.json(theaters);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get theaters by city
router.get('/city/:city', async (req, res) => {
  try {
    const theaters = await Theater.find({
      'location.city': { $regex: req.params.city, $options: 'i' },
      isActive: true
    });
    res.json(theaters);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get theater by ID
router.get('/:id', async (req, res) => {
  try {
    const theater = await Theater.findById(req.params.id);
    if (!theater) {
      return res.status(404).json({ message: 'Theater not found' });
    }
    res.json(theater);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new theater (Admin)
router.post('/', async (req, res) => {
  try {
    const theater = new Theater(req.body);
    const newTheater = await theater.save();
    res.status(201).json(newTheater);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update theater (Admin)
router.put('/:id', async (req, res) => {
  try {
    const theater = await Theater.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!theater) {
      return res.status(404).json({ message: 'Theater not found' });
    }
    res.json(theater);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
