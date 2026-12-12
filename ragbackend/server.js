
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import documentRoutes from "./routes/documentRoutes.js";
import dns from "node:dns";

// Fix MongoDB DNS resolution
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://student-management-fullstack-3q8q.vercel.app"
    ],
    credentials: true
}));

app.use(express.json());

// PDF chatbot APIs
app.use("/api/documents", documentRoutes);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on ${PORT}`);
    });
}).catch((error) => {
    console.log("Database connection failed:", error);
});
