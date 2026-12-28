
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import enquiryRoutes from "./routes/enquiryRoutes.js";
import quoteRoutes from "./routes/quoteRoutes.js";
import settingsRoutes from "./routes/settingsRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/enquiry", enquiryRoutes);
app.use("/api/quote", quoteRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/admin", adminRoutes);
// MongoDB connection
connectDB();

// Test route
app.get("/", (req, res) => {
    res.send("Welcome to LeCasa Deuce Backend!");
});

// Server port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`LeCasa Deuce server running on port ${PORT}`);
});
