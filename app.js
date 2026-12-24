const express = require('express');
const path = require('path');

const app = express();
app.use(require('./middleware/logger'));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/students', require('./routes/studentRoutes'));
app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));
app.use(require('./middleware/errorHandler'));

module.exports = app;
