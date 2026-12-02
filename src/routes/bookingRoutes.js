const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, getOwnerBookings, updateBookingStatus } = require('../controllers/bookingController');
const { protect, authorize } = require('../middlewares/auth');

router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.get('/owner', protect, authorize('owner', 'admin'), getOwnerBookings);
router.put('/:id/status', protect, authorize('owner', 'admin'), updateBookingStatus);

module.exports = router;