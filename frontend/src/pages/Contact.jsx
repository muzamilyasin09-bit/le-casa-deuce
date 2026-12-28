
import { useState } from "react";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import {
    MapPin,
    Phone,
    Mail,
    ArrowRight,
    CheckCircle
} from "lucide-react";

function Contact() {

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
                setSuccess("Thank you! Your enquiry has been submitted successfully.");

                setFormData({
                    fullName: "",
                    email: "",
                    phone: "",
                    location: "",
                    productType: "",
                    message: ""
                });
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white">

            <Helmet>
                <title>Contact Us | Le-Casa Deuce | Jammu & Kashmir</title>

                <meta
                    name="description"
                    content="Contact Le-Casa Deuce for premium uPVC windows and doors in Jammu & Kashmir. Send us your project requirements and our team will help you explore suitable solutions."
                />

                <meta
                    property="og:title"
                    content="Contact Le-Casa Deuce | Get in Touch"
                />

                <meta
                    property="og:description"
                    content="Have a project in mind? Contact Le-Casa Deuce to discuss your uPVC window and door requirements."
                />
            </Helmet>

            {/* Hero Section */}
            <section className="bg-[#f5f3ef] py-24 px-6">

                <div className="max-w-7xl mx-auto text-center">

                    <p className="text-sm uppercase tracking-[5px] text-amber-700 mb-5">
                        We'd Love to Hear From You
                    </p>

                    <h1 className="text-4xl md:text-6xl font-light text-gray-900">
                        Contact Us
                    </h1>

                    <p className="text-gray-600 max-w-2xl mx-auto mt-6 leading-8">
                        Have a project in mind? Get in touch with
                        LeCasa Deuce to discuss your uPVC window and
                        door requirements.
                    </p>

                </div>

            </section>

            {/* Contact Information and Form */}
            <section className="py-24 px-6">

                <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-14">

                    {/* Contact Information */}
                    <div className="lg:col-span-1">

                        <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-4">
                            Get in Touch
                        </p>

                        <h2 className="text-3xl font-light text-gray-900 mb-6">
                            Let's Start a
                            <span className="font-semibold"> Conversation.</span>
                        </h2>

                        <p className="text-gray-600 leading-8 mb-10">
                            Whether you are planning a new home,
                            renovating an existing space or exploring
                            product options, we would be happy to hear
                            from you.
                        </p>

                        <div className="space-y-8">

                            <div className="flex gap-5">

                                <div className="w-12 h-12 bg-[#f5f3ef] flex items-center justify-center shrink-0">
                                    <MapPin className="text-amber-700" />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Our Location
                                    </h3>

                                    <p className="text-gray-600 mt-2">
                                        Jammu & Kashmir, India
                                    </p>
                                </div>

                            </div>

                            <div className="flex gap-5">

                                <div className="w-12 h-12 bg-[#f5f3ef] flex items-center justify-center shrink-0">
                                    <Phone className="text-amber-700" />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Phone
                                    </h3>

                                    <p className="text-gray-500 mt-2">
                                        Contact number coming soon
                                    </p>
                                </div>

                            </div>

                            <div className="flex gap-5">

                                <div className="w-12 h-12 bg-[#f5f3ef] flex items-center justify-center shrink-0">
                                    <Mail className="text-amber-700" />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Email
                                    </h3>

                                    <p className="text-gray-500 mt-2">
                                        Email address coming soon
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Enquiry Form */}
                    <div className="lg:col-span-2 bg-[#f8f7f4] p-7 md:p-12">

                        <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-4">
                            Send an Enquiry
                        </p>

                        <h2 className="text-3xl font-light text-gray-900 mb-9">
                            Tell Us About Your Project
                        </h2>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >

                            <div className="grid md:grid-cols-2 gap-6">

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                        className="w-full bg-white border border-gray-200 px-4 py-4 outline-none focus:border-amber-700"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                        className="w-full bg-white border border-gray-200 px-4 py-4 outline-none focus:border-amber-700"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Phone Number
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter your phone number"
                                        required
                                        className="w-full bg-white border border-gray-200 px-4 py-4 outline-none focus:border-amber-700"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Your Location
                                    </label>

                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="Enter your city or area"
                                        required
                                        className="w-full bg-white border border-gray-200 px-4 py-4 outline-none focus:border-amber-700"
                                    />
                                </div>

                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Product Interested In
                                </label>

                                <select
                                    name="productType"
                                    value={formData.productType}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-white border border-gray-200 px-4 py-4 outline-none focus:border-amber-700"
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
                                <label className="block text-sm font-medium mb-2">
                                    Your Message
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    placeholder="Tell us about your requirements..."
                                    className="w-full bg-white border border-gray-200 px-4 py-4 outline-none focus:border-amber-700 resize-none"
                                ></textarea>
                            </div>

                            {success && (
                                <div className="flex items-start gap-3 bg-green-50 text-green-700 p-4">
                                    <CheckCircle size={20} className="shrink-0" />
                                    <p>{success}</p>
                                </div>
                            )}

                            {error && (
                                <div className="bg-red-50 text-red-700 p-4">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="inline-flex items-center gap-3 bg-[#242424] text-white px-9 py-4 hover:bg-amber-800 transition disabled:opacity-50"
                            >
                                {loading ? "Submitting..." : "Submit Enquiry"}
                                <ArrowRight size={18} />
                            </button>

                        </form>

                    </div>

                </div>

            </section>

        </div>
    );
}

export default Contact;
