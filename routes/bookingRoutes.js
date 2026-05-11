const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

router.get('/', bookingController.getBookings);
router.get('/:id', bookingController.getBooking);
router.post('/', bookingController.addBooking);
router.put('/:id', bookingController.editBooking);
router.delete('/:id', bookingController.cancelBooking);

module.exports = router;