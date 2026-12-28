
import express from "express";

import {
    createQuote,
    getAllQuotes,
    updateQuoteStatus,
    deleteQuote
} from "../controllers/quoteController.js";

import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// Public route - customers can submit quote requests
router.post("/create", createQuote);

// Protected routes - admin login required
router.get("/all", adminAuth, getAllQuotes);
router.put("/update/:id", adminAuth, updateQuoteStatus);
router.delete("/delete/:id", adminAuth, deleteQuote);

export default router;
