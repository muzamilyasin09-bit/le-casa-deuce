import { useState } from "react";
import axios from "axios";
import { Phone, Mail, MapPin, Send } from "lucide-react";

function ContactSection() {

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        location: "",
        productType: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setSuccess("");
        setError("");

        try {
            const { data } = await axios.post(
                "http://https://le-casa-deuce-backend-new.onrender.com/api/enquiry/create",
                formData
            );

            if (data.success) {
                setSuccess("Your enquiry has been submitted successfully!");

                setFormData({
                    fullName: "",
                    email: "",
                    phone: "",
                    location: "",
                    productType: "",
                    message: ""
                });
            }

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="py-24 bg-[#faf9f6]">

            <div className="max-w-7xl mx-auto px-6 lg:px-10">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Information */}
                    <div>

                        <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-5">
                            Get In Touch
                        </p>

                        <h2 className="text-3xl md:text-5xl font-semibold text-gray-900 leading-tight mb-7">
                            Let's Create
                            <span className="block text-amber-700">
                                Something Beautiful.
                            </span>
                        </h2>

                        <p className="text-gray-500 leading-8 mb-10 max-w-lg">
                            Planning a new home or renovating your space?
                            Tell us what you're looking for. Our team can
                            help you explore suitable uPVC window and
                            door solutions.
                        </p>

                        <div className="space-y-7">

                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 bg-white flex items-center justify-center">
                                    <Phone className="text-amber-700" />
                                </div>

                                <div>
                                    <p className="text-sm text-gray-400">
                                        Phone
                                    </p>
                                    <p className="text-gray-900 font-medium">
                                        Contact details coming soon
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 bg-white flex items-center justify-center">
                                    <Mail className="text-amber-700" />
                                </div>

                                <div>
                                    <p className="text-sm text-gray-400">
                                        Email
                                    </p>
                                    <p className="text-gray-900 font-medium">
                                        Contact details coming soon
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 bg-white flex items-center justify-center">
                                    <MapPin className="text-amber-700" />
                                </div>

                                <div>
                                    <p className="text-sm text-gray-400">
                                        Service Area
                                    </p>
                                    <p className="text-gray-900 font-medium">
                                        Jammu & Kashmir, India
                                    </p>
                                </div>
                            </div>

                        </div>

                    </div>

                    {/* Enquiry Form */}
                    <div className="bg-white p-7 md:p-10 shadow-sm">

                        <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                            Request a Free Quote
                        </h3>

                        <p className="text-sm text-gray-500 mb-8">
                            Share your requirements and we'll get back to you.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div>
                                <label className="block text-sm text-gray-700 mb-2">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                    className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-amber-700"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                <div>
                                    <label className="block text-sm text-gray-700 mb-2">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Your email"
                                        required
                                        className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-amber-700"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-700 mb-2">
                                        Phone Number
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Your phone number"
                                        required
                                        className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-amber-700"
                                    />
                                </div>

                            </div>

                            <div>
                                <label className="block text-sm text-gray-700 mb-2">
                                    Your Location
                                </label>

                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="Enter your city or area"
                                    required
                                    className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-amber-700"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-700 mb-2">
                                    Interested In
                                </label>

                                <select
                                    name="productType"
                                    value={formData.productType}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-amber-700 bg-white"
                                >
                                    <option value="">
                                        Select a product
                                    </option>

                                    <option value="uPVC Windows">
                                        uPVC Windows
                                    </option>

                                    <option value="uPVC Doors">
                                        uPVC Doors
                                    </option>

                                    <option value="Both">
                                        Both Windows & Doors
                                    </option>

                                </select>
                            </div>

                            <div>
                                <label className="block text-sm text-gray-700 mb-2">
                                    Your Requirements
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="4"
                                    placeholder="Tell us about your project..."
                                    className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-amber-700 resize-none"
                                />
                            </div>

                            {success && (
                                <p className="text-green-700 text-sm">
                                    {success}
                                </p>
                            )}

                            {error && (
                                <p className="text-red-600 text-sm">
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-gray-900 hover:bg-amber-700 text-white py-4 flex items-center justify-center gap-3 transition disabled:opacity-60"
                            >
                                {loading ? "Submitting..." : "Submit Enquiry"}
                                <Send size={17} />
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default ContactSection;
