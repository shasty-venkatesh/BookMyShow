const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  genre: [{
    type: String,
    required: true
  }],
  language: [{
    type: String,
    required: true
  }],
  duration: {
    type: Number, // in minutes
    required: true
  },
  releaseDate: {
    type: Date,
    required: true
  },
  rating: {
    type: String,
    enum: ['U', 'U/A', 'A', 'R'],
    default: 'U/A'
  },
  posterUrl: {
    type: String,
    default: 'https://via.placeholder.com/300x450'
  },
  cast: [{
    name: String,
    role: String
  }],
  director: {
    type: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Movie', movieSchema);
