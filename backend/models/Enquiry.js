
import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },

        phone: {
            type: String,
            required: true,
            trim: true
        },

        location: {
            type: String,
            required: true,
            trim: true
        },

        productType: {
            type: String,
            required: true,
            enum: ["uPVC Windows", "uPVC Doors", "Both"]
        },

        message: {
            type: String,
            trim: true
        },

        status: {
            type: String,
            enum: ["New", "Contacted", "Completed"],
            default: "New"
        }
    },
    {
        timestamps: true
    }
);

const Enquiry = mongoose.model("Enquiry", enquirySchema);

export default Enquiry;
