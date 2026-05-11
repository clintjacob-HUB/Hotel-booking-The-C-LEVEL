const db = require('../config/db');

// Get all bookings (not deleted)
const getAllBookings = async () => {
    const result = await db.query(
        `SELECT b.booking_id, b.user_id, u.name as user_name, b.room_id, r.room_type, 
         b.check_in, b.check_out, b.status, b.created_at
         FROM bookings b
         JOIN users u ON b.user_id = u.user_id
         JOIN rooms r ON b.room_id = r.room_id
         WHERE b.is_deleted = false
         ORDER BY b.booking_id`
    );
    return result.rows;
};

// Get booking by ID
const getBookingById = async (id) => {
    const result = await db.query(
        `SELECT b.booking_id, b.user_id, u.name as user_name, b.room_id, r.room_type, r.price,
         b.check_in, b.check_out, b.status, b.created_at
         FROM bookings b
         JOIN users u ON b.user_id = u.user_id
         JOIN rooms r ON b.room_id = r.room_id
         WHERE b.booking_id = $1 AND b.is_deleted = false`,
        [id]
    );
    return result.rows[0];
};

// Create new booking
const createBooking = async (user_id, room_id, check_in, check_out, status) => {
    const result = await db.query(
        `INSERT INTO bookings (user_id, room_id, check_in, check_out, status) 
         VALUES ($1, $2, $3, $4, $5) 
         RETURNING booking_id, user_id, room_id, check_in, check_out, status`,
        [user_id, room_id, check_in, check_out, status || 'pending']
    );
    return result.rows[0];
};

// Update booking
const updateBooking = async (id, check_in, check_out, status) => {
    const result = await db.query(
        `UPDATE bookings SET check_in = $1, check_out = $2, status = $3 
         WHERE booking_id = $4 AND is_deleted = false 
         RETURNING booking_id, user_id, room_id, check_in, check_out, status`,
        [check_in, check_out, status, id]
    );
    return result.rows[0];
};

// Soft delete booking
const deleteBooking = async (id) => {
    const result = await db.query(
        'UPDATE bookings SET is_deleted = true WHERE booking_id = $1 RETURNING booking_id',
        [id]
    );
    return result.rows[0];
};

module.exports = { getAllBookings, getBookingById, createBooking, updateBooking, deleteBooking }; 