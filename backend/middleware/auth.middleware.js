import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const protect = async (req, res, next) => {
    try {
        let accessToken = req.cookies?.accessToken;

        if (!accessToken && req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
            accessToken = req.headers.authorization.split(" ")[1];
        }

        if (!accessToken) {
            return res.status(401).json({
                success: false,
                message: "Access token is required",
            });
        }
        const decoded = jwt.verify(accessToken, process.env.JWT_ACCESS_SECRET);
        const user = await User.findById(decoded.userId).select("-password -refreshToken");
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found",
            });
        }
        req.user = user;
        req.userId = user._id;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Authentication failed. Invalid or expired token.",
        });
    }
};

export const optionalProtect = async (req, res, next) => {
    try {
        let accessToken = req.cookies?.accessToken;

        if (!accessToken && req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
            accessToken = req.headers.authorization.split(" ")[1];
        }

        if (!accessToken) {
            return next();
        }

        const decoded = jwt.verify(accessToken, process.env.JWT_ACCESS_SECRET);
        const user = await User.findById(decoded.userId).select("-password -refreshToken");
        if (user) {
            req.user = user;
            req.userId = user._id;
        }
    } catch {
        // Ignore invalid/expired token on public routes and treat as guest
    }
    return next();
};

export default protect;