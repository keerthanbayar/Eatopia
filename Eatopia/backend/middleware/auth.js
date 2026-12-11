// backend/middleware/auth.js
const jwt = require("jsonwebtoken");

// Middleware to protect routes and optionally check roles
module.exports = function (requiredRole) { // 'requiredRole' can be 'admin', 'college', or null/undefined
    return (req, res, next) => {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Access denied. No token provided." });
        }

        const token = authHeader.split(" ")[1];

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded.user; // Ensure you assign the 'user' object from payload

            // --- NEW: Role-based check ---
            if (requiredRole && req.user.role !== requiredRole) {
                return res.status(403).json({ message: `Access denied. Requires ${requiredRole} role.` });
            }
            // --- END NEW ---

            next();
        } catch (err) {
            console.error("Token verification failed:", err.message);
            res.status(401).json({ message: "Invalid token" });
        }
    };
};