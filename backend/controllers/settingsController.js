
import Settings from "../models/Settings.js";

// Get company settings
export const getSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne();

        // Create default settings if none exist
        if (!settings) {
            settings = await Settings.create({});
        }

        res.status(200).json({
            success: true,
            settings
        });

    } catch (error) {
        console.error("Get settings error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to fetch settings."
        });
    }
};

// Update company settings
export const updateSettings = async (req, res) => {
    try {
        const {
            companyName,
            email,
            phone,
            location,
            description,
            adminName,
            adminEmail
        } = req.body;

        let settings = await Settings.findOne();

        if (!settings) {
            settings = new Settings();
        }

        settings.companyName = companyName;
        settings.email = email;
        settings.phone = phone;
        settings.location = location;
        settings.description = description;
        settings.adminName = adminName;
        settings.adminEmail = adminEmail;

        await settings.save();

        res.status(200).json({
            success: true,
            message: "Settings updated successfully!",
            settings
        });

    } catch (error) {
        console.error("Update settings error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to update settings."
        });
    }
};
