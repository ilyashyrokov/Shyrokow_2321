import postService from './post.service.js';

const getAllPosts = (req, res) => {
  const posts = postService.getAllPosts();

  return res.status(200).json(posts);
};

const getPostById = (req, res) => {
  const post = postService.getPostById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  return res.status(200).json(post);
};

const getPostUser = (req, res) => {
  const user = postService.getPostUser(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.status(200).json(user);
};

const getPostComments = (req, res) => {
  const comments = postService.getPostComments(req.params.id);

  if (!comments) {
    return res.status(404).json({ message: 'Comments not found' });
  }

  return res.status(200).json(comments);
};

const createPost = (req, res) => {
  const { title, content, userId } = req.body;

  if (!title || !content || !userId) {
    return res.status(400).json({ message: 'Title, content and userId are required' });
  }

  const post = postService.createNewPost(req.body);

  return res.status(201).json(post);
};

const updatePost = (req, res) => {
  const { title, content, userId } = req.body;
  const post = postService.updatePost(req.params.id, { title, content, userId });

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  return res.status(200).json(post);
};

const deletePost = (req, res) => {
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