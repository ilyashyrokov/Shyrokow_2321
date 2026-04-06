import { Router, Request, Response } from 'express';
import User from './user.model.js';
import * as usersService from './user.service.js';

const router = Router();

// Типизация для метода GET, который получает всех пользователей
router.route('/').get(async (_req: Request, res: Response): Promise<void> => {
  try {
    const users = await usersService.getAll();
    // Преобразование полей пользователя и исключение секретных данных, например, "password"
    const response = users.map(User.toResponse);
    res.json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    // Обработка ошибок, например, при невозможности получить пользователей
    res.status(500).json({ message: 'Error fetching users', error: message });
  }
});

export default router;