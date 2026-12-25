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
app.set("trust proxy", 1);

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:3000",
    ...(process.env.FRONTEND_URL
        ? process.env.FRONTEND_URL.split(",").map((url) => url.trim())
        : []),
];

app.use(
    cors({
        origin: (origin, callback) => {
            // Mobile App (APK), Postman ya allowed website ko allow karo
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(null, false);
        },
        credentials: true,
    })
);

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