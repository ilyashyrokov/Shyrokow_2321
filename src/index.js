import app from './app.js';  // Используем import вместо require
import { PORT } from './common/config.js'; // Импортируем порт из конфигурации

app.listen(PORT, () => {
  console.log(`App is running on http://localhost:${PORT}`);
});