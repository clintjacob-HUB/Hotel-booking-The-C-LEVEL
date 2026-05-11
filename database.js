const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'hotel_db',
    password: 'sa',  // ← YOUR PASSWORD IS 'sa'
    port: 5432,
});

pool.connect((err, client, release) => {
    if (err) {
        console.error('❌ Database error:', err.message);
    } else {
        console.log('✅ Database connected successfully');
        release();
    }
});

module.exports = pool;