import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../modules/user/user.model.js"; 

dotenv.config();

const SecretKey = process.env.SECRETKEY;

export const isAuthenticated = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Access Denied. No token provided." });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, SecretKey);

        const user = await User.findById(decoded.id);
        if (!user || !user.isActive) {
            return res.status(401).json({ message: "User not found or deactivated." });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error("JWT Error:", error.message);
        return res.status(401).json({ message: "Invalid or expired token." });
    }
};

export const authorize = (roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized. Please login first." });
        }

        // Allow moderator to change roles except for admin accounts
        if (roles && !roles.includes(req.user.role)) {
            // If moderator, allow changing roles except for admin
            if (req.user.role === "moderator" && roles.includes("moderator")) {
                // If trying to change an admin's role, block
                if (req.body.role === "admin") {
                    return res.status(403).json({
                        message: "Moderator cannot assign admin role.",
                    });
                }
                // Otherwise, allow
                return next();
            }
            return res.status(403).json({
                message: "Access Denied. You do not have permission for this action.",
            });
        }

        next();
    };
};
