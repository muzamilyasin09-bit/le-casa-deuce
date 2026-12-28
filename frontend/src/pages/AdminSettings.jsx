
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import {
    ArrowLeft,
    Settings,
    Building2,
    Mail,
    Phone,
    MapPin,
    User,
    Save
} from "lucide-react";

function AdminSettings() {

    // Get the logged-in administrator from localStorage
    const [admin] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("admin")) || {
                name: "Administrator",
                email: ""
            };
        } catch {
            return {
                name: "Administrator",
                email: ""
            };
        }
    });

    const [company, setCompany] = useState({
        companyName: "LeCasa Deuce",
        email: "",
        phone: "",
        location: "Jammu & Kashmir, India",
        description: "Premium uPVC Windows and Doors"
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Get authentication token
    const getAuthConfig = () => {
        const token = localStorage.getItem("adminToken");

        return {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };
    };

    // Fetch saved company settings from MongoDB
    useEffect(() => {

        const fetchSettings = async () => {
            try {
                const response = await axios.get(
                    "http://https://le-casa-deuce-backend-new.onrender.com/api/settings"
                );

                if (response.data.success) {
                    const settings = response.data.settings;

                    setCompany({
                        companyName: settings.companyName || "",
                        email: settings.email || "",
                        phone: settings.phone || "",
                        location: settings.location || "",
                        description: settings.description || ""
                    });
                }

            } catch (error) {
                console.error("Settings fetching error:", error);
                alert("Unable to load settings.");
            } finally {
                setLoading(false);
            }
        };

        fetchSettings();

    }, []);

    // Handle company input changes
    const handleCompanyChange = (e) => {
        setCompany({
            ...company,
            [e.target.name]: e.target.value
        });
    };

    // Save company settings to MongoDB
    const handleSave = async (e) => {
        e.preventDefault();

        setSaving(true);

        try {
            const response = await axios.put(
                "http://https://le-casa-deuce-backend-new.onrender.com/api/settings/update",
                {
                    companyName: company.companyName,
                    email: company.email,
                    phone: company.phone,
                    location: company.location,
                    description: company.description,

                    // Keep administrator details synchronized
                    adminName: admin.name,
                    adminEmail: admin.email
                },
                getAuthConfig()
            );

            if (response.data.success) {
                alert("Settings saved successfully!");
            }

        } catch (error) {
            console.error("Settings saving error:", error);
            alert("Unable to save settings.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#f5f5f2]">
                <p className="text-gray-500">Loading settings...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f5f5f2] p-6 md:p-10">

            <div className="max-w-5xl mx-auto">

                <Link
                    to="/admin"
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-black mb-8"
                >
                    <ArrowLeft size={18} />
                    Back to Dashboard
                </Link>

                <div className="flex items-center gap-3 mb-8">
                    <Settings size={30} className="text-[#b69b74]" />

                    <div>
                        <h1 className="text-3xl font-semibold text-[#171717]">
                            Admin Settings
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Manage your company and administrator information.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSave} className="space-y-7">

                    {/* Company Information */}
                    <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">

                        <div className="flex items-center gap-3 mb-7">
                            <Building2 size={22} className="text-[#b69b74]" />

                            <h2 className="text-xl font-semibold text-[#171717]">
                                Company Information
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    Company Name
                                </label>

                                <input
                                    type="text"
                                    name="companyName"
                                    value={company.companyName}
                                    onChange={handleCompanyChange}
                                    required
                                    className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#b69b74]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    Company Email
                                </label>

                                <div className="relative">
                                    <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                                    <input
                                        type="email"
                                        name="email"
                                        value={company.email}
                                        onChange={handleCompanyChange}
                                        placeholder="company@example.com"
                                        className="w-full border border-gray-200 rounded-lg pl-11 pr-4 py-3 outline-none focus:border-[#b69b74]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    Phone Number
                                </label>

                                <div className="relative">
                                    <Phone size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                                    <input
                                        type="text"
                                        name="phone"
                                        value={company.phone}
                                        onChange={handleCompanyChange}
                                        placeholder="Enter company phone"
                                        className="w-full border border-gray-200 rounded-lg pl-11 pr-4 py-3 outline-none focus:border-[#b69b74]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    Business Location
                                </label>

                                <div className="relative">
                                    <MapPin size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                                    <input
                                        type="text"
                                        name="location"
                                        value={company.location}
                                        onChange={handleCompanyChange}
                                        className="w-full border border-gray-200 rounded-lg pl-11 pr-4 py-3 outline-none focus:border-[#b69b74]"
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    Company Description
                                </label>

                                <textarea
                                    name="description"
                                    value={company.description}
                                    onChange={handleCompanyChange}
                                    rows="3"
                                    className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#b69b74] resize-none"
                                />
                            </div>

                        </div>
                    </div>

                    {/* Administrator Profile */}
                    <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">

                        <div className="flex items-center gap-3 mb-3">
                            <User size={22} className="text-[#b69b74]" />

                            <h2 className="text-xl font-semibold text-[#171717]">
                                Administrator Profile
                            </h2>
                        </div>

                        <p className="text-sm text-gray-400 mb-7">
                            These details belong to your registered admin login account and cannot be edited here.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    Admin Name
                                </label>

                                <input
                                    type="text"
                                    value={admin.name}
                                    readOnly
                                    className="w-full border border-gray-200 bg-gray-50 text-gray-600 rounded-lg px-4 py-3 outline-none cursor-not-allowed"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    Admin Email
                                </label>

                                <input
                                    type="email"
                                    value={admin.email}
                                    readOnly
                                    className="w-full border border-gray-200 bg-gray-50 text-gray-600 rounded-lg px-4 py-3 outline-none cursor-not-allowed"
                                />
                            </div>

                        </div>

                        <div className="mt-5 flex items-center gap-2 text-xs text-gray-400">
                            <User size={14} />
                            <span>Registered administrator account</span>
                        </div>

                    </div>

                    {/* Save Button */}
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={saving}
                            className="flex items-center gap-2 bg-[#171717] text-white px-7 py-3 rounded-lg hover:bg-[#333] disabled:opacity-60 transition"
                        >
                            <Save size={18} />
                            {saving ? "Saving..." : "Save Settings"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default AdminSettings;
