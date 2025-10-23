const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log(`🚀 Сервер запущено на порту ${PORT}`);
  console.log(`📡 API доступний за адресою: http://localhost:${PORT}`);
  console.log(`📚 Документація: http://localhost:${PORT}/api/users`);
  console.log('='.repeat(50));
});