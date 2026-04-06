import { Request, Response } from 'express';
import userService from './user.service.js';

interface CreateUserRequestBody {
  name: string;
  email: string;
}

const getAllUsers = (req: Request, res: Response): Response => {
  const users = userService.getAllUsers();

  if (users.length === 0) {
    return res.status(404).json({ message: 'No users found' });
  }

  return res.status(200).json(users);
};

const getUserById = (req: Request<{ id: string }>, res: Response): Response => {
  const { id } = req.params;
  const user = userService.getUserById(id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.status(200).json(user);
};

const getUserPosts = (req: Request<{ id: string }>, res: Response): Response => {
  const { id } = req.params;
  const posts = userService.getUserPosts(id);

  if (!posts) {
    return res.status(404).json({ message: 'Posts not found' });
  }

  return res.status(200).json(posts);
};

const getUserComments = (req: Request<{ id: string }>, res: Response): Response => {
  const { id } = req.params;
  const comments = userService.getUserComments(id);

  if (!comments) {
    return res.status(404).json({ message: 'Comments not found' });
  }

  return res.status(200).json(comments);
};

const createUser = (req: Request<{}, {}, CreateUserRequestBody>, res: Response): Response => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required' });
  }

  const user = userService.createNewUser(req.body);
  return res.status(201).json(user);
};

const updateUser = (req: Request<{ id: string }>, res: Response): Response => {
  const { name, email } = req.body;
  const user = userService.updateUser(req.params.id, { name, email });

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.status(200).json(user);
};

const deleteUser = (req: Request<{ id: string }>, res: Response): Response => {
  const user = userService.deleteUser(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.status(200).json(user);
};

export default {
  getAllUsers,
  getUserById,
  getUserPosts,
  getUserComments,
  createUser,
  updateUser,
  deleteUser,
};