import express from 'express';
import {
  createPost,
  getPosts,
  toggleLike,
  addComment,
  deletePost,
} from '../controllers/postController.js';
import protect from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Public feed (supports ?page=1&limit=10)
router.get('/', getPosts);

// Protected routes
router.post('/', protect, upload.single('image'), createPost);
router.put('/:id/like', protect, toggleLike);
router.post('/:id/comments', protect, addComment);
router.delete('/:id', protect, deletePost);

export default router;