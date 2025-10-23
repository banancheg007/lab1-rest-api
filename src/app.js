const express = require('express');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Middleware для парсингу JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware для логування запитів
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Головний маршрут
app.get('/', (req, res) => {
  res.json({
    message: 'Вітаємо в REST API для керування користувачами',
    version: '1.0.0',
    endpoints: {
      users: '/api/users'
    }
  });
});

// Підключення маршрутів користувачів
app.use('/api/users', userRoutes);

// Обробка 404 помилок
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Маршрут не знайдено'
  });
});

// Глобальний обробник помилок
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Внутрішня помилка сервера',
    error: err.message
  });
});

module.exports = app;