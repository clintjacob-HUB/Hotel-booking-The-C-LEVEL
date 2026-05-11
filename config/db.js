const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'hotel_db',
    password: 'sa',  // ← CHANGE THIS to your PostgreSQL password
    port: 5432
});

// Test connection
pool.connect((err) => {
    if (err) {
        console.log("❌ Database NOT connected!", err.message);
    } else {
        console.log("✅ Database connected successfully!");
    }
});

module.exports = pool;