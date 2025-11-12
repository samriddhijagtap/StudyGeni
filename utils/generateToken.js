import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const generateToken = (res, userId) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    console.warn(
      'JWT_SECRET is not configured. Falling back to an insecure development secret.'
    );
  }

  const token = jwt.sign({ userId }, secret || 'development-secret', {
    expiresIn: '30d', // Expires in 30 days
  });

  // Note: We are returning the token to be sent in the response body.
  // You could also set it as an HTTP-only cookie here.
  return token;
};

export default generateToken;