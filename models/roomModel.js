const db = require('../config/db');

// Get all rooms (not deleted)
const getAllRooms = async () => {
    const result = await db.query(
        'SELECT room_id, room_type, price, status FROM rooms WHERE is_deleted = false ORDER BY room_id'
    );
    return result.rows;
};

// Create new room
const createRoom = async (room_type, price, status) => {
    const result = await db.query(
        'INSERT INTO rooms (room_type, price, status) VALUES ($1, $2, $3) RETURNING room_id, room_type, price, status',
        [room_type, price, status]
    );
    return result.rows[0];
};

// Update room
const updateRoom = async (id, room_type, price, status) => {
    const result = await db.query(
        'UPDATE rooms SET room_type = $1, price = $2, status = $3 WHERE room_id = $4 AND is_deleted = false RETURNING room_id, room_type, price, status',
        [room_type, price, status, id]
    );
    return result.rows[0];
};

// Soft delete room
const deleteRoom = async (id) => {
    const result = await db.query(
        'UPDATE rooms SET is_deleted = true WHERE room_id = $1 RETURNING room_id',
        [id]
    );
    return result.rows[0];
};

module.exports = { getAllRooms, createRoom, updateRoom, deleteRoom };