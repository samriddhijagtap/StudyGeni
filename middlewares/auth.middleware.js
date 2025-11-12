import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import User from '../models/user.model.js'; // <-- This path is corrected
import dotenv from 'dotenv';

dotenv.config();

export const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Read the JWT from the 'Authorization' header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from the token
      req.user = await User.findById(decoded.userId).select('-password');

      if (!req.user) {
        res.status(401);
        throw new Error('Not authorized, user not found');
      }
    } catch (error) {
      console.error(error);
      res.status(401);
      throw new Error('Not authorized, token failed');
    }
  }

  if (!token) {
    res.status(401);
    throw new Error('Not authorized, no token');
  }

  // Call next exactly once
  next();
});

// Middleware to check for Teacher role
export const isTeacher = (req, res, next) => {
  if (req.user && req.user.role === 'Teacher') {
    return next();
  } else {
    res.status(403); // Forbidden
    throw new Error('Not authorized. Teacher access only.');
  }
};

// Middleware to check for Student role
export const isStudent = (req, res, next) => {
  if (req.user && req.user.role === 'Student') {
    return next();
  } else {
    res.status(403); // Forbidden
    throw new Error('Not authorized. Student access only.');
  }
};

