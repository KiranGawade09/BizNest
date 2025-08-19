require('dotenv').config();
const mysql = require('mysql2');  // Correct library import for `mysql2`

// Database connection configuration
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'cafe',
    port: process.env.DB_PORT || 3306  // Default MySQL port
});

// Database connection logic
db.connect((err) => {
    if (err) {
        console.error('Database connection error:', err);
        process.exit(1);  // Ensures server stops if the database fails to connect
    } else {
        console.log('Connected to MySQL Database');
    }
});

// Export the connection object for use in other files
module.exports = db;
