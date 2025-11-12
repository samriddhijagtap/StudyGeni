import asyncHandler from 'express-async-handler';
import File from '../models/file.model.js';
import { generateAiContent } from '../utils/gemini.service.js';

// @desc    Get AI-generated summary for a file
// @route   GET /api/ai/:id/summary
// @access  Private
const getAiSummary = asyncHandler(async (req, res) => {
  const file = await File.findById(req.params.id);

  if (!file) {
    res.status(404);
    throw new Error('File not found');
  }

  // This is the prompt we send to the AI
  const prompt = `
    Generate a concise, bullet-pointed summary for a study document with the following details:
    - Title: "${file.title}"
    - Subject: "${file.subject}"
    - Description: "${file.description}"
    
    The summary should highlight the key learning objectives.
  `;

  const summary = await generateAiContent(prompt);
  res.json({ summary });
});

// @desc    Get AI-generated quiz for a file
// @route   GET /api/ai/:id/quiz
// @access  Private
const getAiQuiz = asyncHandler(async (req, res) => {
  const file = await File.findById(req.params.id);

  if (!file) {
    res.status(404);
    throw new Error('File not found');
  }

  const prompt = `
    Generate a 5-question multiple-choice quiz (with 4 options each) 
    based on a study document with the following details:
    - Title: "${file.title}"
    - Subject: "${file.subject}"
    - Description: "${file.description}"

    Provide the correct answer for each question.
    Format the response clearly.
  `;

  const quiz = await generateAiContent(prompt);
  res.json({ quiz });
});

export { getAiSummary, getAiQuiz };