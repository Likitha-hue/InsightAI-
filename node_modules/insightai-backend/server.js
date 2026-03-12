const express = require('express');
const cors = require('cors');
require('dotenv').config();
const queryRoutes = require('./routes/queryRoutes');
const filterRoutes = require('./routes/filterRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const { initializeDatabase } = require('./db/database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Initialize database
try {
    initializeDatabase();
} catch (err) {
    console.error('❌ Database initialization error:', err.message);
}

// Routes
app.use('/api/queries', queryRoutes);
app.use('/api/filters', filterRoutes);
app.use('/api/upload', uploadRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('❌ Error:', err.message);
    res.status(500).json({ error: 'Server error', message: err.message });
});

const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n✅ Server is running on http://localhost:${PORT}`);
    console.log(`📊 API Health: http://localhost:${PORT}/api/health\n`);
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is already in use. Try: PORT=5001 node server.js`);
        process.exit(1);
    } else {
        console.error('❌ Server error:', err.message);
        process.exit(1);
    }
});
