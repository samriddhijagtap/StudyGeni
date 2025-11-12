import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import cloudinary from '../config/cloudinary.js';

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'studygeni_files', // A folder in your Cloudinary account
    resource_type: 'auto', // Automatically detect file type (PDF, DOCX, etc.)
    allowed_formats: ['pdf', 'docx', 'pptx', 'txt'],
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB file size limit
  fileFilter: (req, file, cb) => {
    // You can add more specific file type checks here if needed
    cb(null, true);
  },
});

export default upload;