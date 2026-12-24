
const express = require('express');
const path = require('path');

const app = express();

// 1. Request Logger
app.use((req, res, next) => {
    console.log('INCOMING REQUEST:', req.method, req.originalUrl);
    next();
});

// 2. Custom Logger Middleware
app.use(require('./middleware/logger'));

// 3. Parse JSON Request Body
app.use(express.json());

// 4. Serve Static Files
app.use(express.static(path.join(__dirname, 'public')));

// 5. Student API Routes
app.use('/api/students', require('./routes/studentRoutes'));

// 6. 404 Route Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// 7. Centralized Error Handler
app.use(require('./middleware/errorHandler'));

module.exports = app;
