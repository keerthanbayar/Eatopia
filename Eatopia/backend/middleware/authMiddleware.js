const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        
        if (!token) {
            return res.status(401).json({ message: 'No token, authorization denied' });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Find user by the decoded ID
        const user = await User.findById(decoded.userId || decoded.id).select('-password');
        
        if (!user) {
            return res.status(401).json({ message: 'Token is not valid - user not found' });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error('Auth middleware error:', error.message);
        
        // Provide more specific error messages
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ message: 'Invalid token format' });
        } else if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: 'Token has expired' });
        } else {
            return res.status(401).json({ message: 'Token verification failed' });
        }
    }
};

// Role-based middleware
const requireRole = (roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: 'Access denied - no user found' });
        }

        // Ensure roles is an array
        const allowedRoles = Array.isArray(roles) ? roles : [roles];
        
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: 'Insufficient permissions',
                required: allowedRoles,
                current: req.user.role
            });
        }

        next();
    };
};

// Admin-only middleware (shortcut)
const requireAdmin = requireRole(['admin']);

// Chef-only middleware (shortcut)
const requireChef = requireRole(['chef']);

// Multi-role middleware (admin or chef)
const requireAdminOrChef = requireRole(['admin', 'chef']);

module.exports = { 
    authMiddleware, 
    requireRole, 
    requireAdmin, 
    requireChef, 
    requireAdminOrChef 
};