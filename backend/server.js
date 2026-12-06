import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import morgan from "morgan";
import authRouters from "./routes/auth.route.js";
import personRouters from "./routes/person.route.js";
import transactionRouter from "./routes/transaction.route.js";
import contactRouter from "./routes/contact.route.js";
import passwordRouter from "./routes/password.route.js";
import { generalRateLimiter } from "./middleware/rateLimiter.middleware.js";

const app = express();
app.set('trust proxy', 1);
const configuredOrigins = (process.env.ALLOWED_ORIGINS || process.env.FRONTEND_URL || "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

const defaultOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
    "http://localhost:5000",
];

const allowedOrigins = [...new Set([...defaultOrigins, ...configuredOrigins])];

app.use(cors({
    origin: function (origin, callback) {
        // Mobile apps (React Native/APK), Postman, and server-to-server have no origin -> Allow
        if (!origin) return callback(null, true);

        // Local development: allow localhost and private LAN IPs dynamically (no hardcoded confidential IPs)
        const isLocalhost = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
        const isPrivateIP = /^https?:\/\/(10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+)(:\d+)?$/.test(origin);

        if (isLocalhost || isPrivateIP || allowedOrigins.includes(origin)) {
            return callback(null, origin);
        }

        // Production fallback: allow if no strict frontend origin enforced
        if (!process.env.FRONTEND_URL && !process.env.ALLOWED_ORIGINS) {
            return callback(null, origin);
        }

        return callback(null, false);
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-client-platform", "X-Requested-With", "Accept"],
    credentials: true
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());
app.use(morgan('dev'));

// Health Check Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Khata Backend API is running smoothly (Web & Mobile Ready)"
    });
});

// Database Connect
connectDB();

// Rate Limiter
app.use("/api", generalRateLimiter);

// API Routes
app.use("/api/auth", authRouters);
app.use("/api/persons", personRouters);
app.use("/api/transaction", transactionRouter);
app.use("/api/contact", contactRouter);
app.use("/api/passwords", passwordRouter);

const port = process.env.PORT || 5000;
app.listen(port, '0.0.0.0', () => {
    console.log(`Backend server running on port ${port}`);
});