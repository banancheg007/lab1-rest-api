const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} = require('../controllers/userController');

// Маршрути для користувачів
router.get('/', getAllUsers);           // GET /api/users - отримати всіх
router.get('/:id', getUserById);        // GET /api/users/:id - отримати одного
router.post('/', createUser);           // POST /api/users - створити нового
router.put('/:id', updateUser);         // PUT /api/users/:id - оновити
router.delete('/:id', deleteUser);      // DELETE /api/users/:id - видалити

module.exports = router;