
import express from "express";

import {
    getSettings,
    updateSettings
} from "../controllers/settingsController.js";

import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// Public route - website can display company information
router.get("/", getSettings);

// Protected route - only admin can change settings
router.put("/update", adminAuth, updateSettings);

export default router;
