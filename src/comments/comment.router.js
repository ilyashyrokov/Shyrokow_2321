import express from 'express';
import commentController from './comment.controller.js';

const router = express.Router();

router.get('/', commentController.getAllComments);
router.get('/:id', commentController.getCommentById);
router.get('/:id/user', commentController.getCommentUser);
router.get('/:id/post', commentController.getCommentPost);
router.post('/', commentController.createComment);
router.put('/:id', commentController.updateComment);
router.delete('/:id', commentController.deleteComment);

export default router; 