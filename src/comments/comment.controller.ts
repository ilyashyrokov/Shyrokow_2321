import { Request, Response } from 'express';
import commentService from './comment.service.js';

interface CreateCommentRequestBody {
  content: string;
  userId: string;
  postId: string;
}

const getAllComments = (req: Request, res: Response): Response => {
  const comments = commentService.getAllComments();
  return res.status(200).json(comments);
};

const getCommentById = (req: Request<{ id: string }>, res: Response): Response => {
  let { id } = req.params;

  // Проверка, если id - это массив, извлекаем первый элемент
  if (Array.isArray(id)) {
    id = id[0];
  }

  // Проверяем, что id существует и является строкой
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ message: 'Invalid ID' });
  }

  const comment = commentService.getCommentById(id);

  if (!comment) {
    return res.status(404).json({ message: 'Comment not found' });
  }

  return res.status(200).json(comment);
};

const getCommentUser = (req: Request<{ id: string }>, res: Response): Response => {
  let { id } = req.params;

  // Проверка, если id - это массив, извлекаем первый элемент
  if (Array.isArray(id)) {
    id = id[0];
  }

  // Проверяем, что id существует и является строкой
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ message: 'Invalid ID' });
  }

  const user = commentService.getCommentUser(id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.status(200).json(user);
};

const getCommentPost = (req: Request<{ id: string }>, res: Response): Response => {
  let { id } = req.params;

  // Проверка, если id - это массив, извлекаем первый элемент
  if (Array.isArray(id)) {
    id = id[0];
  }

  // Проверяем, что id существует и является строкой
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ message: 'Invalid ID' });
  }

  const post = commentService.getCommentPost(id);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  return res.status(200).json(post);
};

const createComment = (req: Request<{}, {}, CreateCommentRequestBody>, res: Response): Response => {
  const { content, userId, postId } = req.body;

  // Проверка на обязательные параметры
  if (!content || !userId || !postId) {
    return res.status(400).json({ message: 'Content, userId, and postId are required' });
  }

  const comment = commentService.createNewComment(req.body);
  return res.status(201).json(comment);
};

const updateComment = (req: Request<{ id: string }>, res: Response): Response => {
  const { content, userId, postId } = req.body;
  const comment = commentService.updateComment(req.params.id, { content, userId, postId });

  if (!comment) {
    return res.status(404).json({ message: 'Comment not found' });
  }

  return res.status(200).json(comment);
};

const deleteComment = (req: Request<{ id: string }>, res: Response): Response => {
  const comment = commentService.deleteComment(req.params.id);

  if (!comment) {
    return res.status(404).json({ message: 'Comment not found' });
  }

  return res.status(200).json(comment);
};

export default {
  getAllComments,
  getCommentById,
  getCommentUser,
  getCommentPost,
  createComment,
  updateComment,
  deleteComment,
};