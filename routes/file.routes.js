import express from 'express';
import {
  uploadFile,
  getAllFiles,
  getMyUploads,
  getSpecificFile,
} from '../controllers/file.controller.js';
import { protect, isTeacher } from '../middlewares/auth.middleware.js';
import upload from '../middlewares/upload.middleware.js';

const router = express.Router();

// Upload a file (Teacher only)
router.post('/upload', protect, isTeacher, upload.single('file'), uploadFile);

// Get all files (All authenticated users)
router.get('/', protect, getAllFiles);

// Get teacher's own uploads (Teacher only)
router.get('/my-uploads', protect, isTeacher, getMyUploads);

// Get single file by ID
router.get('/:id', protect, getSpecificFile);

export default router;
