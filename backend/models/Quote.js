
import mongoose from "mongoose";

const quoteSchema = new mongoose.Schema(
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
            trim: true,
            default: ""
        },
        status: {
            type: String,
            enum: ["New", "Contacted", "Quoted", "Completed"],
            default: "New"
        }
    },
    { timestamps: true }
);

const Quote = mongoose.model("Quote", quoteSchema, "quotes");

export default Quote;
