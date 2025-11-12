import express from 'express';
const router = express.Router();
import { getAiSummary, getAiQuiz } from '../controllers/ai.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

// This is the line that handles the summary request
router.get('/:id/summary', protect, getAiSummary);

// This handles the quiz request
router.get('/:id/quiz', protect, getAiQuiz);

export default router;