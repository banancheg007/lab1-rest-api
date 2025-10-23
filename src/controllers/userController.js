const { User, users, getNextId } = require('../models/user');

// GET Отримати всіх користувачів
const getAllUsers = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Помилка отримання користувачів',
      error: error.message
    });
  }
};

// GET Отримати користувача за ID
const getUserById = (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: `Користувач з ID ${userId} не знайдений`
      });
    }

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Помилка отримання користувача',
      error: error.message
    });
  }
};

// POST Створити нового користувача
const createUser = (req, res) => {
  try {
    const { name, email, age } = req.body;

    // Валідація
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Поля 'name' та 'email' є обов'язковими"
      });
    }

    // Перевірка на існуючий email
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Користувач з таким email вже існує'
      });
    }

    // Створення нового користувача
    const newUser = new User(getNextId(), name, email, age);
    users.push(newUser);

    res.status(201).json({
      success: true,
      message: 'Користувача успішно створено',
      data: newUser
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Помилка створення користувача',
      error: error.message
    });
  }
};

// PUT Оновити користувача
const updateUser = (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Користувач з ID ${userId} не знайдений`
      });
    }

    const { name, email, age } = req.body;

    // Перевірка email на унікальність (якщо надано)
    if (email && email !== users[userIndex].email) {
      const emailExists = users.find(u => u.email === email);
      if (emailExists) {
        return res.status(400).json({
          success: false,
          message: 'Користувач з таким email вже існує'
        });
      }
    }

    // Оновлення полів
    if (name) users[userIndex].name = name;
    if (email) users[userIndex].email = email;
    if (age !== undefined) users[userIndex].age = age;

    res.status(200).json({
      success: true,
      message: 'Користувача успішно оновлено',
      data: users[userIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Помилка оновлення користувача',
      error: error.message
    });
  }
};

// DELETE Видалити користувача
const deleteUser = (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Користувач з ID ${userId} не знайдений`
      });
    }

    const deletedUser = users.splice(userIndex, 1)[0];

    res.status(200).json({
      success: true,
      message: 'Користувача успішно видалено',
      data: deletedUser
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Помилка видалення користувача',
      error: error.message
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};