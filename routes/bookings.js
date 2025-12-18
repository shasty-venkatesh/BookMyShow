const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Show = require('../models/Show');
const User = require('../models/User');

// Get all bookings for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.params.userId })
      .populate({
        path: 'show',
        populate: [
          { path: 'movie' },
          { path: 'theater' }
        ]
      })
      .sort({ bookingDate: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get booking by ID
router.get('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate({
        path: 'show',
        populate: [
          { path: 'movie' },
          { path: 'theater' }
        ]
      })
      .populate('user', '-password');
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new booking
router.post('/', async (req, res) => {
  try {
    const { userId, showId, seats } = req.body;

    // Check if show exists
    const show = await Show.findById(showId);
    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }

    // Check if seats are available
    const seatNumbers = seats.map(s => s.seatNumber);
    const unavailableSeats = seatNumbers.filter(seat => 
      !show.availableSeats.get(seat)
    );

    if (unavailableSeats.length > 0) {
      return res.status(400).json({ 
        message: 'Some seats are not available',
        unavailableSeats 
      });
    }

    // Calculate total amount
    const totalAmount = seats.reduce((sum, seat) => sum + seat.price, 0);

    // Create booking
    const booking = new Booking({
      user: userId,
      show: showId,
      seats,
      totalAmount
    });

    // Update seat availability
    seatNumbers.forEach(seat => {
      show.availableSeats.set(seat, false);
    });
    show.bookedSeats += seatNumbers.length;
    await show.save();

    // Save booking
    const newBooking = await booking.save();

    // Update user bookings
    await User.findByIdAndUpdate(userId, {
      $push: { bookings: newBooking._id }
    });

    const populatedBooking = await Booking.findById(newBooking._id)
      .populate({
        path: 'show',
        populate: [
          { path: 'movie' },
          { path: 'theater' }
        ]
      });

    res.status(201).json(populatedBooking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update booking status
router.put('/:id/status', async (req, res) => {
  try {
    const { bookingStatus, paymentStatus } = req.body;
    
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { bookingStatus, paymentStatus },
      { new: true }
    ).populate({
      path: 'show',
      populate: [
        { path: 'movie' },
        { path: 'theater' }
      ]
    });

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Cancel booking
router.delete('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Release seats
    const show = await Show.findById(booking.show);
    booking.seats.forEach(seat => {
      show.availableSeats.set(seat.seatNumber, true);
    });
    show.bookedSeats -= booking.seats.length;
    await show.save();

    // Update booking status
    booking.bookingStatus = 'Cancelled';
    booking.paymentStatus = 'Refunded';
    await booking.save();

    res.json({ message: 'Booking cancelled successfully', booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
