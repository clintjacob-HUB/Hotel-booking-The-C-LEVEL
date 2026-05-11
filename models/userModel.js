const db = require('../config/db');

// Get all users (not deleted)
const getAllUsers = async () => {
    const result = await db.query(
        'SELECT user_id, name, email, role, created_at FROM users WHERE is_deleted = false ORDER BY user_id'
    );
    return result.rows;
};

// Create new user
const createUser = async (name, email, password, role) => {
    const result = await db.query(
        'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING user_id, name, email, role',
        [name, email, password, role]
    );
    return result.rows[0];
};

module.exports = { getAllUsers, createUser };