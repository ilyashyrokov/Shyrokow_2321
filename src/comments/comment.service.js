// src/comments/comment.service.js

import { randomUUID } from 'crypto';
import commentRepository from './comment.memory.repository.js'; 
import userRepository from '../users/user.memory.repository.js';  
import postRepository from '../posts/post.memory.repository.js';  

const getAllComments = () => commentRepository.getAll();

const getCommentById = (id) => commentRepository.getById(id);

const getCommentUser = (id) => {
  const comment = commentRepository.getById(id);
  if (!comment) return null;
  return userRepository.getById(comment.userId);
};

const getCommentPost = (id) => {
  const comment = commentRepository.getById(id);
  if (!comment) return null;
  return postRepository.getById(comment.postId);
};

const createNewComment = (data) => {
  const comment = { id: randomUUID(), content: data.content, userId: data.userId, postId: data.postId };
  return commentRepository.create(comment);
};

const updateComment = (id, data) => commentRepository.update(id, data);

const deleteComment = (id) => commentRepository.remove(id);

export default { getAllComments, getCommentById, getCommentUser, getCommentPost, createNewComment, updateComment, deleteComment };