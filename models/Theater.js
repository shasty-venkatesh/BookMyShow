const mongoose = require('mongoose');

const theaterSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    address: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    pincode: {
      type: String,
      required: true
    }
  },
  screens: [{
    screenNumber: {
      type: Number,
      required: true
    },
    screenName: {
      type: String,
      required: true
    },
    totalSeats: {
      type: Number,
      required: true
    },
    seatLayout: {
      rows: Number,
      seatsPerRow: Number,
      seatTypes: [{
        type: {
          type: String,
          enum: ['Premium', 'Gold', 'Silver']
        },
        price: Number,
        rows: [String] // e.g., ['A', 'B', 'C']
      }]
    }
  }],
  facilities: [{
    type: String,
    enum: ['Parking', 'Food Court', 'Wheelchair Access', 'AC', 'Dolby Atmos', '3D', '4DX']
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Theater', theaterSchema);
