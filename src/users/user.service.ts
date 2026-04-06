import { randomUUID } from 'crypto';
import userRepository from './user.memory.repository.js'; 
import postRepository from '../posts/post.memory.repository.js'; 
import commentRepository from '../comments/comment.memory.repository.js';  

interface User {
  id: string;
  name: string;
  email: string;
}

interface Post {
  id: string;
  title: string;
  content: string;
  userId: string;
}

interface CommentModel {
  id: string;
  content: string;
  userId: string;
  postId: string;
}

const getAllUsers = (): User[] => userRepository.getAll();

const getUserById = (id: string): User | null => userRepository.getById(id);

const getUserPosts = (id: string): Post[] => postRepository.getByUserId(id);

const getUserComments = (id: string): CommentModel[] => commentRepository.getByUserId(id);

const createNewUser = (data: { name: string; email: string }): User => {
  const user = { id: randomUUID(), name: data.name, email: data.email };
  return userRepository.create(user);
};

const updateUser = (id: string, data: { name?: string; email?: string }): User | null => userRepository.update(id, data);

const deleteUser = (id: string): User | null => {
  const user = userRepository.getById(id);
  if (!user) return null;

  postRepository.deleteByUserId(id);
  commentRepository.deleteByUserId(id);

  return userRepository.remove(id);
};

export default { getAllUsers, getUserById, getUserPosts, getUserComments, createNewUser, updateUser, deleteUser };