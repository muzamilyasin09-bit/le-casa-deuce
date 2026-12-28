
import Enquiry from "../models/Enquiry.js";
import Quote from "../models/Quote.js";
import Admin from "../models/Admin.js";
import createTransporter from "../config/mailer.js";

// Create a new customer enquiry
export const createEnquiry = async (req, res) => {
    try {
        const {
            fullName,
            email,
            phone,
            location,
            productType,
            message
        } = req.body;

        const enquiry = await Enquiry.create({
            fullName,
            email,
            phone,
            location,
            productType,
            message
        });

        // Send email notification to registered admin
        try {
            const admin = await Admin.findOne().select("email");

            if (admin?.email) {
                const transporter = createTransporter();

                await transporter.sendMail({
                    from: process.env.EMAIL_USER,
                    to: admin.email,
                    subject: `New Customer Enquiry - ${fullName}`,
                    text: `
A new customer enquiry has been received.

Customer Details:

Name: ${fullName}
Email: ${email}
Phone: ${phone}
Location: ${location}
Product: ${productType}

Message:
${message}

Please log in to your LeCasa Deuce Admin Dashboard to view this enquiry.
                    `
                });

                console.log("Enquiry notification email sent successfully!");
            } else {
                console.log("No registered admin email found.");
            }

        } catch (emailError) {
            console.error(
                "Enquiry email notification failed:",
                emailError.message
            );
        }

        res.status(201).json({
            success: true,
            message: "Your enquiry has been submitted successfully!",
            enquiry
        });

    } catch (error) {
        console.error("Enquiry creation error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to submit your enquiry.",
            error: error.message
        });
    }
};


// Get all customer enquiries
export const getAllEnquiries = async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            total: enquiries.length,
            enquiries
        });

    } catch (error) {
        console.error("Fetch enquiries error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to fetch enquiries."
        });
    }
};


// Update customer enquiry status
export const updateEnquiryStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const enquiry = await Enquiry.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!enquiry) {
            return res.status(404).json({
                success: false,
                message: "Enquiry not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Enquiry status updated successfully!",
            enquiry
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to update enquiry status.",
            error: error.message
        });
    }
};


// Delete customer enquiry
export const deleteEnquiry = async (req, res) => {
    try {
        const enquiry = await Enquiry.findByIdAndDelete(
            req.params.id
        );

        if (!enquiry) {
            return res.status(404).json({
                success: false,
                message: "Enquiry not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Enquiry deleted successfully!"
        });

    } catch (error) {
        console.error("Delete enquiry error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to delete enquiry."
        });
    }
};


// Get Admin Dashboard Statistics
export const getDashboardStats = async (req, res) => {
    try {
        const totalEnquiries = await Enquiry.countDocuments();

        const totalQuotes = await Quote.countDocuments();

        const newEnquiries = await Enquiry.countDocuments({
            status: "New"
        });

        const pendingQuotes = await Quote.countDocuments({
            status: "New"
        });

        res.status(200).json({
            success: true,
            stats: {
                totalEnquiries,
                totalQuotes,
                newEnquiries,
                pendingQuotes
            }
        });

    } catch (error) {
        console.error("Dashboard statistics error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to fetch dashboard statistics."
        });
    }
};
