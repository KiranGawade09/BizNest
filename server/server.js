require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const { WebSocketServer } = require('ws');


const app = express();
app.use(cors());
app.use(express.json());

// Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'cafe'
});

db.connect(err => {
    if (err) {
        console.error('Database connection failed:', err);
    } else {
        console.log('Connected to MySQL');
    }
});

// Signup Endpoint
app.post('/api/signup', async (req, res) => {
    const { name, email, password, role, employee_id } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const sql = `INSERT INTO users (name, email, password, role, employee_id) VALUES (?, ?, ?, ?, ?)`;
        const values = [name, email, hashedPassword, role, employee_id || null];

        db.query(sql, values, (err, result) => {
            if (err) return res.status(500).json({ error: 'Database error', details: err });
            res.status(201).json({ message: 'User registered successfully!' });
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error });
    }
});

// Login Endpoint
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const sql = `SELECT email, password, role FROM users WHERE email = ?`;

    db.query(sql, [email], async (err, results) => {
        if (err) {
            console.error('Login error:', err);
            return res.status(500).json({ success: false, error: 'Server error during login' });
        }

        if (results.length === 0) {
            return res.status(401).json({ success: false, error: 'Invalid email or password' });
        }

        const user = results[0];

        // Compare the entered password with the hashed password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, error: 'Invalid email or password' });
        }

        res.json({ success: true, message: 'Login successful', role: user.role });
    });
});


// Fetch Staff Dashboard Data
app.get('/api/staff-dashboard', (req, res) => {
    const sql = 'SELECT * FROM staff_dashboard';
    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Error fetching staff data.' });
        }
        res.json(result);
    });
});

// Update Order Status
app.put('/api/update-order-status/:id', (req, res) => {
    const { status } = req.body;
    const { id } = req.params;

    const sql = 'UPDATE staff_dashboard SET order_status = ? WHERE order_id = ?';
    db.query(sql, [status, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Error updating order status.' });
        }
        res.json({ success: true, message: 'Order status updated successfully.' });
    });
});



// WebSocket Server Setup
const server = require('http').createServer(app);
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
    console.log('New WebSocket client connected');

    ws.on('message', (message) => {
        console.log(`Received: ${message}`);
    });

    ws.on('close', () => {
        console.log('Client disconnected');
    });
});



// Update Order Status with WebSocket Broadcast
app.put('/api/update-order-status/:id', (req, res) => {
    const { status } = req.body;
    const { id } = req.params;

    const sql = 'UPDATE staff_dashboard SET order_status = ? WHERE order_id = ?';
    db.query(sql, [status, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Error updating order status.' });
        }

        // Broadcast order status change to all WebSocket clients
        wss.clients.forEach(client => {
            if (client.readyState === client.OPEN) {
                client.send(JSON.stringify({ order_id: id, status }));
            }
        });

        res.json({ success: true, message: 'Order status updated successfully.' });
    });
});



//confirm orderr
app.post('/api/confirm-order', async (req, res) => {
    const { items } = req.body;

    if (!items || items.length === 0) {
        return res.status(400).json({ message: 'No items in the order.' });
    }

    try {
        const [orderResult] = await db.query(
            'INSERT INTO staff_dashboard (order_status) VALUES (?)',
            ['Pending']
        );

        const orderId = orderResult.insertId;

        const orderDetailsData = items.map(item => [orderId, item.menuItemId, item.quantity]);

        await db.query(
            'INSERT INTO order_details (orderId, menuItemId, quantity) VALUES ?',
            [orderDetailsData]
        );

        res.status(201).json({ message: 'Order placed successfully!' });
    } catch (error) {
        console.error('Error inserting order:', error);
        res.status(500).json({ message: 'Failed to place order. Please try again.' });
    }
});



// Server Configuration
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
