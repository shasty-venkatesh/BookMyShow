const mongoose = require('mongoose');

const showSchema = new mongoose.Schema({
  movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
    required: true
  },
  theater: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Theater',
    required: true
  },
  screenNumber: {
    type: Number,
    required: true
  },
  showTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date,
    required: true
  },
  language: {
    type: String,
    required: true
  },
  format: {
    type: String,
    enum: ['2D', '3D', 'IMAX', '4DX'],
    default: '2D'
  },
  pricing: [{
    seatType: {
      type: String,
      enum: ['Premium', 'Gold', 'Silver'],
      required: true
    },
    price: {
      type: Number,
      required: true
    }
  }],
  availableSeats: {
    type: Map,
    of: Boolean,
    default: {}
  },
  totalSeats: {
    type: Number,
    required: true
  },
  bookedSeats: {
    type: Number,
    default: 0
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

// Index for efficient queries
showSchema.index({ movie: 1, theater: 1, showTime: 1 });

module.exports = mongoose.model('Show', showSchema);
