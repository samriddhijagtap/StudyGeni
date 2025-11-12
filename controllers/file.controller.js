import asyncHandler from 'express-async-handler';
import File from '../models/file.model.js';

// @desc    Upload a new file (Teacher only)
// @route   POST /api/files
// @access  Private/Teacher
const uploadFile = asyncHandler(async (req, res) => {
  const { title, description, subject } = req.body;

  if (!title || !description || !subject) {
    res.status(400);
    throw new Error('Title, description, and subject are required.');
  }

  if (!req.file) {
    res.status(400);
    throw new Error('No file uploaded.');
  }

  const fileUrl = req.file.path || req.file.secure_url;
  const publicId = req.file.filename || req.file.public_id;

  if (!fileUrl || !publicId) {
    res.status(500);
    throw new Error('Uploaded file is missing Cloudinary metadata.');
  }

  const file = new File({
    title,
    description,
    subject,
    fileUrl,
    public_id: publicId,
    createdBy: req.user._id,
  });

  const createdFile = await file.save();
  res.status(201).json(createdFile);
});

// @desc    Get all files (for Students and Teachers)
// @route   GET /api/files
// @access  Private
const getAllFiles = asyncHandler(async (req, res) => {
  const files = await File.find({}).populate('createdBy', 'name');
  res.json(files);
});

// @desc    Get a single file by ID
// @route   GET /api/files/:id
// @access  Private
const getSpecificFile = asyncHandler(async (req, res) => {
  const file = await File.findById(req.params.id).populate(
    'createdBy',
    'name'
  );

  if (!file) {
    res.status(404);
    throw new Error('File not found');
  }

  res.json(file);
});

// @desc    Get files uploaded by the logged-in teacher
// @route   GET /api/files/my-uploads
// @access  Private/Teacher
const getMyUploads = asyncHandler(async (req, res) => {
  const files = await File.find({ createdBy: req.user._id });
  res.json(files);
});

export { uploadFile, getAllFiles, getSpecificFile, getMyUploads };