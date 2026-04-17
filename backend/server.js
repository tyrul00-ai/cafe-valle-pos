require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');
const db = require('./db/db'); // Initialize DB

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Adjust for production
        methods: ["GET", "POST"]
    }
});

app.use(cors());
app.use(express.json());

// Make io accessible in routes
app.set('io', io);

// Routes
const whatsappRoute = require('./routes/whatsappRoute');
app.use('/api/v1/whatsapp', whatsappRoute);

// Health Check Endpoint (For Sync / Status)
app.get('/system/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        db_connected: !!db
    });
});

// Socket.io connection for KDS
io.on('connection', (socket) => {
    console.log('A client connected:', socket.id);

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Café Valle Local Server running on port ${PORT}`);

    // Start Background Workers
    const { startSyncService } = require('./services/syncService');
    const { startBackupSchedule } = require('./services/backupService');

    startSyncService();
    startBackupSchedule();
});
