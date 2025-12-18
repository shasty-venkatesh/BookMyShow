const express = require('express');
const router = express.Router();
const Show = require('../models/Show');

// Get all shows
router.get('/', async (req, res) => {
  try {
    const shows = await Show.find({ isActive: true })
      .populate('movie')
      .populate('theater')
      .sort({ showTime: 1 });
    res.json(shows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get shows by movie
router.get('/movie/:movieId', async (req, res) => {
  try {
    const shows = await Show.find({
      movie: req.params.movieId,
      isActive: true,
      showTime: { $gte: new Date() }
    })
      .populate('theater')
      .sort({ showTime: 1 });
    res.json(shows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get shows by theater
router.get('/theater/:theaterId', async (req, res) => {
  try {
    const shows = await Show.find({
      theater: req.params.theaterId,
      isActive: true,
      showTime: { $gte: new Date() }
    })
      .populate('movie')
      .sort({ showTime: 1 });
    res.json(shows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get shows by movie and date
router.get('/movie/:movieId/date/:date', async (req, res) => {
  try {
    const startDate = new Date(req.params.date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(req.params.date);
    endDate.setHours(23, 59, 59, 999);

    const shows = await Show.find({
      movie: req.params.movieId,
      isActive: true,
      showTime: { $gte: startDate, $lte: endDate }
    })
      .populate('theater')
      .sort({ showTime: 1 });
    res.json(shows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get show by ID with seat availability
router.get('/:id', async (req, res) => {
  try {
    const show = await Show.findById(req.params.id)
      .populate('movie')
      .populate('theater');
    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }
    res.json(show);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new show (Admin)
router.post('/', async (req, res) => {
  try {
    const show = new Show(req.body);
    
    // Initialize all seats as available
    const availableSeats = {};
    const theater = await require('../models/Theater').findById(req.body.theater);
    const screen = theater.screens.find(s => s.screenNumber === req.body.screenNumber);
    
    if (screen && screen.seatLayout) {
      const { rows, seatsPerRow } = screen.seatLayout;
      for (let i = 0; i < rows; i++) {
        const rowLetter = String.fromCharCode(65 + i); // A, B, C...
        for (let j = 1; j <= seatsPerRow; j++) {
          availableSeats[`${rowLetter}${j}`] = true;
        }
      }
    }
    
    show.availableSeats = availableSeats;
    show.totalSeats = Object.keys(availableSeats).length;
    
    const newShow = await show.save();
    res.status(201).json(newShow);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update show (Admin)
router.put('/:id', async (req, res) => {
  try {
    const show = await Show.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }
    res.json(show);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
