const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');

// Get all active movies
router.get('/', async (req, res) => {
  try {
    const movies = await Movie.find({ isActive: true }).sort({ releaseDate: -1 });
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get movie by ID
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Search movies
router.get('/search/:query', async (req, res) => {
  try {
    const movies = await Movie.find({
      $or: [
        { title: { $regex: req.params.query, $options: 'i' } },
        { genre: { $regex: req.params.query, $options: 'i' } },
        { language: { $regex: req.params.query, $options: 'i' } }
      ],
      isActive: true
    });
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new movie (Admin)
router.post('/', async (req, res) => {
  try {
    const movie = new Movie(req.body);
    const newMovie = await movie.save();
    res.status(201).json(newMovie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update movie (Admin)
router.put('/:id', async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json(movie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete movie (Admin)
router.delete('/:id', async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json({ message: 'Movie deactivated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
