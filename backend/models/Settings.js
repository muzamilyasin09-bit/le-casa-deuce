
import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            default: "LeCasa Deuce",
            trim: true
        },

        email: {
            type: String,
            default: "",
            trim: true,
            lowercase: true
        },

        phone: {
            type: String,
            default: "",
            trim: true
        },

        location: {
            type: String,
            default: "Jammu & Kashmir, India",
            trim: true
        },

        description: {
            type: String,
            default: "Premium uPVC Windows and Doors",
            trim: true
        },

        adminName: {
            type: String,
            default: "Administrator",
            trim: true
        },

        adminEmail: {
            type: String,
            default: "",
            trim: true,
            lowercase: true
        }
    },
    {
        timestamps: true
    }
);

const Settings = mongoose.model("Settings", settingsSchema, "settings");

export default Settings;
