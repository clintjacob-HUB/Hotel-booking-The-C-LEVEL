const { Pool } = require('pg');

// Connect to PostgreSQL (without database)
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    password: 'sa',  // ← YOUR PASSWORD
    port: 5432,
});

async function setup() {
    console.log('🔄 Setting up database...');
    
    try {
        // Create database
        await pool.query('CREATE DATABASE hotel_db');
        console.log('✅ Database "hotel_db" created');
    } catch (err) {
        if (err.message.includes('already exists')) {
            console.log('✅ Database already exists');
        } else {
            console.log('❌ Error:', err.message);
        }
    }
    
    // Connect to hotel_db
    const dbPool = new Pool({
        user: 'postgres',
        host: 'localhost',
        database: 'hotel_db',
        password: 'sa',  // ← YOUR PASSWORD
        port: 5432,
    });
    
    try {
        // Create users table
        await dbPool.query(`
            CREATE TABLE IF NOT EXISTS users (
                user_id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                role VARCHAR(50) DEFAULT 'customer',
                is_deleted BOOLEAN DEFAULT FALSE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('✅ Users table created');
        
        // Create rooms table
        await dbPool.query(`
            CREATE TABLE IF NOT EXISTS rooms (
                room_id SERIAL PRIMARY KEY,
                room_type VARCHAR(100) NOT NULL,
                price DECIMAL(10,2) NOT NULL,
                status VARCHAR(50) DEFAULT 'available',
                is_deleted BOOLEAN DEFAULT FALSE
            )
        `);
        console.log('✅ Rooms table created');
        
        // Create bookings table
        await dbPool.query(`
            CREATE TABLE IF NOT EXISTS bookings (
                booking_id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(user_id),
                room_id INTEGER REFERENCES rooms(room_id),
                check_in DATE NOT NULL,
                check_out DATE NOT NULL,
                status VARCHAR(50) DEFAULT 'confirmed',
                is_deleted BOOLEAN DEFAULT FALSE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('✅ Bookings table created');
        
        // Insert sample rooms
        const result = await dbPool.query(`
            INSERT INTO rooms (room_type, price, status)
            SELECT 'Deluxe Room', 3000, 'available'
            WHERE NOT EXISTS (SELECT 1 FROM rooms WHERE room_type = 'Deluxe Room')
        `);
        
        await dbPool.query(`
            INSERT INTO rooms (room_type, price, status)
            SELECT 'Standard Room', 2000, 'available'
            WHERE NOT EXISTS (SELECT 1 FROM rooms WHERE room_type = 'Standard Room')
        `);
        
        await dbPool.query(`
            INSERT INTO rooms (room_type, price, status)
            SELECT 'Suite Room', 5000, 'available'
            WHERE NOT EXISTS (SELECT 1 FROM rooms WHERE room_type = 'Suite Room')
        `);
        console.log('✅ Sample rooms inserted');
        
        // Insert admin user
        await dbPool.query(`
            INSERT INTO users (name, email, password, role)
            SELECT 'Admin User', 'admin@hotel.com', 'admin123', 'admin'
            WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'admin@hotel.com')
        `);
        console.log('✅ Admin user created');
        
        console.log('\n🎉 SETUP COMPLETE!');
        console.log('📊 Database ready with:');
        console.log('   - 3 sample rooms');
        console.log('   - 1 admin user');
        
    } catch (err) {
        console.error('❌ Error:', err.message);
    }
    
    await dbPool.end();
    await pool.end();
}

setup();