// src/users/user.service.js

import { randomUUID } from 'crypto';
import userRepository from './user.memory.repository.js';  // Теперь импортируем корректно
import postRepository from '../posts/post.memory.repository.js';
import commentRepository from '../comments/comment.memory.repository.js';

const getAllUsers = () => userRepository.getAll();

const getUserById = (id) => userRepository.getById(id);

const getUserPosts = (id) => postRepository.getByUserId(id);

const getUserComments = (id) => commentRepository.getByUserId(id);

const createNewUser = (data) => {
  const user = { id: randomUUID(), name: data.name, email: data.email };
  return userRepository.create(user);
};

const updateUser = (id, data) => userRepository.update(id, data);

const deleteUser = (id) => {
  const user = userRepository.getById(id);
  if (!user) return null;

  postRepository.deleteByUserId(id);
  commentRepository.deleteByUserId(id);

  return userRepository.remove(id);
};

export default { getAllUsers, getUserById, getUserPosts, getUserComments, createNewUser, updateUser, deleteUser };