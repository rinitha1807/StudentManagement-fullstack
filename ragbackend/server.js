import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import documentRoutes from "./routes/documentRoutes.js";
import dns from "node:dns";

// Fix MongoDB DNS resolution
dns.setServers(["8.8.8.8", "1.1.1.1"]);

dotenv.config();
const app = express();
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());

//pdf chatbot APIs
app.use("/api/documents",documentRoutes);
const PORT = process.env.PORT || 5000;
connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server running on ${PORT}`);
    });
});