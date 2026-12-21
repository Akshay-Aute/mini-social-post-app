import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Verifies JWT token and attaches the logged-in user to req.user
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Expect header format: "Bearer <token>"
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Exclude password before attaching user to the request
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

export default protect;