import express from 'express';
import userController from './user.controller.js';

const router = express.Router();

router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.get('/:id/posts', userController.getUserPosts);
router.get('/:id/comments', userController.getUserComments);
router.post('/', userController.createUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

export default router;