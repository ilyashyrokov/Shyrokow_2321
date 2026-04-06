import commentService from './comment.service.js';

const getAllComments = (req, res) => {
  const comments = commentService.getAllComments();

  return res.status(200).json(comments);
};

const getCommentById = (req, res) => {
  const comment = commentService.getCommentById(req.params.id);

  if (!comment) {
    return res.status(404).json({ message: 'Comment not found' });
  }

  return res.status(200).json(comment);
};

const getCommentUser = (req, res) => {
  const user = commentService.getCommentUser(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.status(200).json(user);
};

const getCommentPost = (req, res) => {
  const post = commentService.getCommentPost(req.params.id);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  return res.status(200).json(post);
};

const createComment = (req, res) => {
  const { content, userId, postId } = req.body;

  if (!content || !userId || !postId) {
    return res.status(400).json({ message: 'Content, userId and postId are required' });
  }

  const comment = commentService.createNewComment(req.body);

  return res.status(201).json(comment);
};

const updateComment = (req, res) => {
  const { content, userId, postId } = req.body;
  const comment = commentService.updateComment(req.params.id, { content, userId, postId });

  if (!comment) {
    return res.status(404).json({ message: 'Comment not found' });
  }

  return res.status(200).json(comment);
};

const deleteComment = (req, res) => {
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