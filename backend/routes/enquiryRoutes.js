
import express from "express";

import {
    createEnquiry,
    getAllEnquiries,
    updateEnquiryStatus,
    deleteEnquiry,
    getDashboardStats
} from "../controllers/enquiryController.js";

import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// Public route - customers can submit enquiries
router.post("/create", createEnquiry);

// Protected routes - admin login required
router.get("/all", adminAuth, getAllEnquiries);
router.put("/update/:id", adminAuth, updateEnquiryStatus);
router.delete("/delete/:id", adminAuth, deleteEnquiry);
router.get("/dashboard-stats", adminAuth, getDashboardStats);

export default router;
