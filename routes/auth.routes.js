import express from 'express';
const router = express.Router();
import {
  registerUser,
  loginUser,
  getUserInfo,
} from '../controllers/auth.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getUserInfo); // Matches your PDF

export default router;