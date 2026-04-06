import { randomUUID } from 'crypto';
import postRepository from './post.memory.repository.js'; 
import userRepository from '../users/user.memory.repository.js';
import commentRepository from '../comments/comment.memory.repository.js';

interface Post {
  id: string;
  title: string;
  content: string;
  userId: string;
}

interface User {
  id: string;
  name: string;
  email: string;
}

interface CommentModel {
  id: string;
  content: string;
  userId: string;
  postId: string;
}

const getAllPosts = (): Post[] => postRepository.getAll();

const getPostById = (id: string): Post | null => postRepository.getById(id);

const getPostUser = (id: string): User | null => {
  const post = postRepository.getById(id);
  if (!post) return null;
  return userRepository.getById(post.userId);
};

const getPostComments = (id: string): CommentModel[] => commentRepository.getByPostId(id);

const createNewPost = (data: { title: string; content: string; userId: string }): Post => {
  const post = { id: randomUUID(), title: data.title, content: data.content, userId: data.userId };
  return postRepository.create(post);
};

const updatePost = (id: string, data: { title?: string; content?: string; userId?: string }): Post | null => postRepository.update(id, data);

const deletePost = (id: string): Post | null => postRepository.remove(id);

const deletePostsByUserId = (userId: string): void => postRepository.deleteByUserId(userId);

export default { getAllPosts, getPostById, getPostUser, getPostComments, createNewPost, updatePost, deletePost, deletePostsByUserId };