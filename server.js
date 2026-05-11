const express = require('express');
const pool = require('./database');

const app = express();
const PORT = 5000;

// ✅ CORS FIX - Add this EXACT code
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Credentials', true);
    
    // Handle preflight requests
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.json({ message: "Hotel Booking API is running..." });
});

// ============= USERS ROUTES =============
// Get all users
app.get('/api/users', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM users WHERE is_deleted = false');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create user
app.post('/api/users', async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *',
            [name, email, password, role || 'customer']
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ============= ROOMS ROUTES =============
// Get all rooms
app.get('/api/rooms', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM rooms WHERE is_deleted = false');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create room
app.post('/api/rooms', async (req, res) => {
    const { room_type, price, status } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO rooms (room_type, price, status) VALUES ($1, $2, $3) RETURNING *',
            [room_type, price, status || 'available']
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update room
app.put('/api/rooms/:id', async (req, res) => {
    const { id } = req.params;
    const { room_type, price, status } = req.body;
    try {
        const result = await pool.query(
            'UPDATE rooms SET room_type = $1, price = $2, status = $3 WHERE room_id = $4 RETURNING *',
            [room_type, price, status, id]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Soft delete room
app.delete('/api/rooms/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('UPDATE rooms SET is_deleted = true WHERE room_id = $1', [id]);
        res.json({ message: 'Room deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ============= BOOKINGS ROUTES =============
// Get all bookings
app.get('/api/bookings', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM bookings WHERE is_deleted = false');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create booking
app.post('/api/bookings', async (req, res) => {
    const { user_id, room_id, check_in, check_out, status } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO bookings (user_id, room_id, check_in, check_out, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [user_id, room_id, check_in, check_out, status || 'confirmed']
        );
        
        // Update room status to booked
        await pool.query('UPDATE rooms SET status = $1 WHERE room_id = $2', ['booked', room_id]);
        
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update booking
app.put('/api/bookings/:id', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
        const result = await pool.query(
            'UPDATE bookings SET status = $1 WHERE booking_id = $2 RETURNING *',
            [status, id]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Test route
app.get('/api/test', (req, res) => {
    res.json({ message: "Test route working!" });
});

app.post('/api/test', (req, res) => {
    res.json({ received: req.body });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});