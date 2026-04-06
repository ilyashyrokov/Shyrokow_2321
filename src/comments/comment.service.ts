import { randomUUID } from 'crypto';
import commentRepository from './comment.memory.repository.js';
import userRepository from '../users/user.memory.repository.js';
import postRepository from '../posts/post.memory.repository.js';

interface CommentModel {
  id: string;
  content: string;
  userId: string;
  postId: string;
}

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

const getAllComments = (): CommentModel[] => commentRepository.getAll();

const getCommentById = (id: string): CommentModel | null => commentRepository.getById(id);

const getCommentUser = (id: string): User | null => {
  const comment = commentRepository.getById(id);
  if (!comment) return null;
  return userRepository.getById(comment.userId);
};

const getCommentPost = (id: string): Post | null => {
  const comment = commentRepository.getById(id);
  if (!comment) return null;
  return postRepository.getById(comment.postId);
};

const createNewComment = (data: { content: string; userId: string; postId: string }): CommentModel => {
  const comment = { id: randomUUID(), content: data.content, userId: data.userId, postId: data.postId };
  return commentRepository.create(comment);
};

const updateComment = (id: string, data: { content?: string; userId?: string; postId?: string }): CommentModel | null => commentRepository.update(id, data);

const deleteComment = (id: string): CommentModel | null => commentRepository.remove(id);

export default { getAllComments, getCommentById, getCommentUser, getCommentPost, createNewComment, updateComment, deleteComment };