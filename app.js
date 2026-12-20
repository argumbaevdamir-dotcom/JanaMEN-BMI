const express = require('express');
const profileRoutes = require('./routes/profileRoutes');
const bmiRoutes = require('./routes/bmiRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => { console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`); next(); });
app.use(express.static('public'));
app.use('/', bmiRoutes);
app.use('/api/profiles', profileRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
