
import Quote from "../models/Quote.js";
import Admin from "../models/Admin.js";
import createTransporter from "../config/mailer.js";

// Create a new quote request
export const createQuote = async (req, res) => {
    try {
        const {
            fullName,
            email,
            phone,
            location,
            productType,
            message
        } = req.body;

        const newQuote = await Quote.create({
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
                    subject: `New Quote Request - ${fullName}`,
                    text: `
A new customer quote request has been received.

Customer Details:

Name: ${fullName}
Email: ${email}
Phone: ${phone}
Location: ${location}
Product: ${productType}

Message:
${message}

Please log in to your LeCasa Deuce Admin Dashboard to view this quote request.
                    `
                });

                console.log("Quote notification email sent successfully!");
            } else {
                console.log("No registered admin email found.");
            }

        } catch (emailError) {
            console.error("Quote email notification failed:", emailError.message);
        }

        res.status(201).json({
            success: true,
            message: "Quote request submitted successfully!",
            quote: newQuote
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get all quote requests
export const getAllQuotes = async (req, res) => {
    try {
        const quotes = await Quote.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            total: quotes.length,
            quotes
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update quote status
export const updateQuoteStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const updatedQuote = await Quote.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!updatedQuote) {
            return res.status(404).json({
                success: false,
                message: "Quote request not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Quote status updated successfully!",
            quote: updatedQuote
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete a quote request
export const deleteQuote = async (req, res) => {
    try {
        const deletedQuote = await Quote.findByIdAndDelete(req.params.id);

        if (!deletedQuote) {
            return res.status(404).json({
                success: false,
                message: "Quote request not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Quote request deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
