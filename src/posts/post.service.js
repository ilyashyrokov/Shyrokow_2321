// src/posts/post.service.js

import { randomUUID } from 'crypto';
import postRepository from './post.memory.repository.js';  // Изменено с require на import
import userRepository from '../users/user.memory.repository.js';
import commentRepository from '../comments/comment.memory.repository.js';

const getAllPosts = () => postRepository.getAll();

const getPostById = (id) => postRepository.getById(id);

const getPostUser = (id) => {
  const post = postRepository.getById(id);
  if (!post) return null;
  return userRepository.getById(post.userId);
};

const getPostComments = (id) => commentRepository.getByPostId(id);

const createNewPost = (data) => {
  const post = { id: randomUUID(), title: data.title, content: data.content, userId: data.userId };
  return postRepository.create(post);
};

const updatePost = (id, data) => postRepository.update(id, data);

const deletePost = (id) => postRepository.remove(id);

const deletePostsByUserId = (userId) => postRepository.deleteByUserId(userId);

export default { getAllPosts, getPostById, getPostUser, getPostComments, createNewPost, updatePost, deletePost, deletePostsByUserId };