const bookingModel = require('../models/bookingModel');

// Get all bookings
const getBookings = async (req, res) => {
    try {
        const bookings = await bookingModel.getAllBookings();
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get booking by ID
const getBooking = async (req, res) => {
    try {
        const booking = await bookingModel.getBookingById(req.params.id);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        res.json(booking);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create new booking
const addBooking = async (req, res) => {
    const { user_id, room_id, check_in, check_out, status } = req.body;
    
    if (!user_id || !room_id || !check_in || !check_out) {
        return res.status(400).json({ message: 'user_id, room_id, check_in, and check_out are required' });
    }
    
    try {
        const newBooking = await bookingModel.createBooking(user_id, room_id, check_in, check_out, status);
        res.status(201).json({ message: 'Booking created', booking: newBooking });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update booking
const editBooking = async (req, res) => {
    const { check_in, check_out, status } = req.body;
    
    try {
        const updatedBooking = await bookingModel.updateBooking(req.params.id, check_in, check_out, status);
        if (!updatedBooking) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        res.json({ message: 'Booking updated', booking: updatedBooking });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Cancel booking (soft delete)
const cancelBooking = async (req, res) => {
    try {
        const deletedBooking = await bookingModel.deleteBooking(req.params.id);
        if (!deletedBooking) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        res.json({ message: 'Booking cancelled successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getBookings, getBooking, addBooking, editBooking, cancelBooking };