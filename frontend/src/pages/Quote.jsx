
import { useState } from "react";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import {
    ArrowRight,
    CheckCircle,
    ClipboardList,
    Headset,
    Ruler
} from "lucide-react";

function Quote() {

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
                "http://https://le-casa-deuce-backend-new.onrender.com/api/quote/create",
                formData
            );

            if (data.success) {
                setSuccess(
                    "Your quote request has been submitted successfully. Our team will get in touch with you."
                );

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
                "Unable to submit your request. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white">

            <Helmet>
                <title>Request a Quote | uPVC Windows & Doors | Le-Casa Deuce</title>

                <meta
                    name="description"
                    content="Request a free quote from Le-Casa Deuce for premium uPVC windows and doors in Jammu & Kashmir. Share your project requirements and get in touch with our team."
                />

                <meta
                    property="og:title"
                    content="Request a Quote | Le-Casa Deuce"
                />

                <meta
                    property="og:description"
                    content="Planning a new project? Request a quote for premium uPVC windows and doors from Le-Casa Deuce."
                />
            </Helmet>

            {/* Hero Section */}
            <section className="bg-[#242424] py-24 px-6">

                <div className="max-w-7xl mx-auto text-center">

                    <p className="text-sm uppercase tracking-[5px] text-amber-300 mb-5">
                        Let's Discuss Your Project
                    </p>

                    <h1 className="text-4xl md:text-6xl font-light text-white">
                        Request a Quote
                    </h1>

                    <p className="text-gray-300 max-w-2xl mx-auto mt-6 leading-8">
                        Tell us what you have in mind. Share your
                        requirements for uPVC windows and doors, and
                        we'll get in touch to discuss your project.
                    </p>

                </div>

            </section>

            {/* Quote Form Section */}
            <section className="py-24 px-6">

                <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-14">

                    {/* Left Information */}
                    <div>

                        <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-4">
                            Your Project Starts Here
                        </p>

                        <h2 className="text-3xl md:text-4xl font-light text-gray-900 leading-tight">
                            Let's Find the
                            <span className="font-semibold"> Right Solution.</span>
                        </h2>

                        <p className="text-gray-600 leading-8 mt-6">
                            Every project is different. Whether you are
                            building a new home or upgrading an existing
                            property, tell us a little about your needs.
                        </p>

                        <div className="space-y-8 mt-12">

                            <div className="flex gap-5">

                                <div className="w-12 h-12 bg-[#f5f3ef] flex items-center justify-center shrink-0">
                                    <ClipboardList className="text-amber-700" />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Share Your Requirements
                                    </h3>

                                    <p className="text-gray-500 mt-2 leading-6">
                                        Tell us which products you are
                                        interested in.
                                    </p>
                                </div>

                            </div>

                            <div className="flex gap-5">

                                <div className="w-12 h-12 bg-[#f5f3ef] flex items-center justify-center shrink-0">
                                    <Ruler className="text-amber-700" />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Discuss Your Project
                                    </h3>

                                    <p className="text-gray-500 mt-2 leading-6">
                                        Share available measurements or
                                        project details in your message.
                                    </p>
                                </div>

                            </div>

                            <div className="flex gap-5">

                                <div className="w-12 h-12 bg-[#f5f3ef] flex items-center justify-center shrink-0">
                                    <Headset className="text-amber-700" />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Get in Touch
                                    </h3>

                                    <p className="text-gray-500 mt-2 leading-6">
                                        Our team can follow up using
                                        the contact details you provide.
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Quote Form */}
                    <div className="lg:col-span-2 bg-[#f8f7f4] p-7 md:p-12">

                        <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-4">
                            Quote Request Form
                        </p>

                        <h2 className="text-3xl font-light text-gray-900 mb-9">
                            Tell Us About Your Requirements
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
                                        placeholder="Enter your full name"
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
                                        Project Location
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
                                    What Are You Looking For?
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
                                    Project Details
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="6"
                                    placeholder="Tell us about your project, approximate measurements, quantity or any special requirements..."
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
                                {loading ? "Submitting..." : "Request My Quote"}
                                <ArrowRight size={18} />
                            </button>

                        </form>

                    </div>

                </div>

            </section>

        </div>
    );
}

export default Quote;
    