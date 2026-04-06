import { Request, Response } from 'express';
import postService from './post.service.js';

interface CreatePostRequestBody {
  title: string;
  content: string;
  userId: string;
}

const getAllPosts = (req: Request, res: Response): Response => {
  const posts = postService.getAllPosts();
  return res.status(200).json(posts);
};

const getPostById = (req: Request<{ id: string }>, res: Response): Response => {
  const { id } = req.params;
  const post = postService.getPostById(id);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  return res.status(200).json(post);
};

const getPostUser = (req: Request<{ id: string }>, res: Response): Response => {
  const { id } = req.params;
  const user = postService.getPostUser(id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.status(200).json(user);
};

const getPostComments = (req: Request<{ id: string }>, res: Response): Response => {
  const { id } = req.params;
  const comments = postService.getPostComments(id);

  if (!comments) {
    return res.status(404).json({ message: 'Comments not found' });
  }

  return res.status(200).json(comments);
};

const createPost = (req: Request<{}, {}, CreatePostRequestBody>, res: Response): Response => {
  const { title, content, userId } = req.body;

  if (!title || !content || !userId) {
    return res.status(400).json({ message: 'Title, content, and userId are required' });
  }

  const post = postService.createNewPost(req.body);
  return res.status(201).json(post);
};

const updatePost = (req: Request<{ id: string }>, res: Response): Response => {
  const { title, content, userId } = req.body;
  const post = postService.updatePost(req.params.id, { title, content, userId });

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  return res.status(200).json(post);
};

const deletePost = (req: Request<{ id: string }>, res: Response): Response => {
  const post = postService.deletePost(req.params.id);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  return res.status(200).json(post);
};

export default {
  getAllPosts,
  getPostById,
  getPostUser,
  getPostComments,
  createPost,
  updatePost,
  deletePost,
};