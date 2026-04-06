import userService from './user.service.js';

const getAllUsers = (req, res) => {
  const users = userService.getAllUsers();

  if (users.length === 0) {
    return res.status(404).json({ message: 'No users found' });
  }

  return res.status(200).json(users);
};

const getUserById = (req, res) => {
  const user = userService.getUserById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.status(200).json(user);
};

const getUserPosts = (req, res) => {
  const posts = userService.getUserPosts(req.params.id);

  if (!posts) {
    return res.status(404).json({ message: 'Posts not found' });
  }

  return res.status(200).json(posts);
};

const getUserComments = (req, res) => {
  const comments = userService.getUserComments(req.params.id);

  if (!comments) {
    return res.status(404).json({ message: 'Comments not found' });
  }

  return res.status(200).json(comments);
};

const createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required' });
  }

  const user = userService.createNewUser(req.body);

  return res.status(201).json(user);
};

const updateUser = (req, res) => {
  const { name, email } = req.body;
  const user = userService.updateUser(req.params.id, { name, email });

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.status(200).json(user);
};

const deleteUser = (req, res) => {
  const user = userService.deleteUser(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.status(200).json(user);
};

export default {
  getAllUsers,
  getUserById,
  getUserPosts,
  getUserComments,
  createUser,
  updateUser,
  deleteUser,
};