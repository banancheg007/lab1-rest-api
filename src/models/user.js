// Модель користувача (поки що без БД, просто в памʼяті)
class User {
  constructor(id, name, email, age) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.age = age;
    this.createdAt = new Date();
  }
}

// Тимчасове сховище даних (замість БД)
let users = [
  new User(1, 'Іван Петренко', 'ivan@example.com', 25),
  new User(2, 'Марія Коваленко', 'maria@example.com', 30),
  new User(3, 'Олексій Шевченко', 'oleksiy@example.com', 28)
];

// Лічильник для генерації ID
let nextId = 4;

module.exports = {
  User,
  users,
  getNextId: () => nextId++
};