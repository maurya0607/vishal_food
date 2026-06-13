import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'foodies_secret_fallback_key';

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  // The token is usually sent as 'Bearer <token>'
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    console.error('JWT Verification Error:', error.message);
    return res.status(403).json({ message: 'Invalid or expired token.' });
  }
};
