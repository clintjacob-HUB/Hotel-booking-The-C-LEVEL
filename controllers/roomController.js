const roomModel = require('../models/roomModel');

// Get all rooms
const getRooms = async (req, res) => {
    try {
        const rooms = await roomModel.getAllRooms();
        res.json(rooms);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create new room
const addRoom = async (req, res) => {
    const { room_type, price, status } = req.body;
    
    if (!room_type || !price) {
        return res.status(400).json({ message: 'room_type and price are required' });
    }
    
    try {
        const newRoom = await roomModel.createRoom(room_type, price, status || 'available');
        res.status(201).json({ message: 'Room created', room: newRoom });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update room
const editRoom = async (req, res) => {
    const { room_type, price, status } = req.body;
    
    try {
        const updatedRoom = await roomModel.updateRoom(req.params.id, room_type, price, status);
        if (!updatedRoom) {
            return res.status(404).json({ message: 'Room not found' });
        }
        res.json({ message: 'Room updated', room: updatedRoom });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Soft delete room
const removeRoom = async (req, res) => {
    try {
        const deletedRoom = await roomModel.deleteRoom(req.params.id);
        if (!deletedRoom) {
            return res.status(404).json({ message: 'Room not found' });
        }
        res.json({ message: 'Room deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getRooms, addRoom, editRoom, removeRoom };