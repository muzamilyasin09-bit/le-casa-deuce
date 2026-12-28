
import { useEffect, useState } from "react";
import adminAxios from "../utils/adminAxios";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

import {
    LayoutDashboard,
    MessageSquare,
    FileText,
    Users,
    Settings,
    LogOut,
    Mail,
    Phone,
    MapPin,
    Clock,
    ArrowUpRight
} from "lucide-react";

function Admin() {
    const navigate = useNavigate();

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

    const [stats, setStats] = useState({
        totalEnquiries: 0,
        totalQuotes: 0,
        newEnquiries: 0,
        pendingQuotes: 0
    });

    const [company, setCompany] = useState({
        companyName: "Le-Casa Deuce",
        email: "",
        phone: "",
        location: "Jammu & Kashmir, India",
        description: "Premium uPVC Windows and Doors"
    });

    const [activities, setActivities] = useState([]);
    const [activityLoading, setActivityLoading] = useState(true);

    // Fetch dashboard statistics
    useEffect(() => {
        const fetchDashboardStats = async () => {
            try {
                const response = await adminAxios.get(
                    "/enquiry/dashboard-stats"
                );

                if (response.data.success) {
                    setStats(response.data.stats);
                }
            } catch (error) {
                console.error("Dashboard statistics error:", error);
            }
        };

        fetchDashboardStats();
    }, []);

    // Fetch company settings
    useEffect(() => {
        const fetchCompanySettings = async () => {
            try {
                const response = await axios.get(
                    "http://https://le-casa-deuce-backend-new.onrender.com/api/settings"
                );

                if (response.data.success) {
                    const settings = response.data.settings;

                    setCompany({
                        companyName: settings.companyName || "Le-Casa Deuce",
                        email: settings.email || "",
                        phone: settings.phone || "",
                        location: settings.location || "",
                        description: settings.description || ""
                    });
                }
            } catch (error) {
                console.error("Company settings error:", error);
            }
        };

        fetchCompanySettings();
    }, []);

    // Fetch recent enquiries and quote requests
    useEffect(() => {
        const fetchRecentActivity = async () => {
            try {
                setActivityLoading(true);

                const [enquiryResponse, quoteResponse] = await Promise.all([
                    adminAxios.get("/enquiry/all"),
                    adminAxios.get("/quote/all")
                ]);

                const enquiries = (
                    enquiryResponse.data.enquiries || []
                ).map((item) => ({
                    ...item,
                    activityType: "enquiry"
                }));

                const quotes = (
                    quoteResponse.data.quotes || []
                ).map((item) => ({
                    ...item,
                    activityType: "quote"
                }));

                const allActivities = [...enquiries, ...quotes];

                allActivities.sort(
                    (a, b) =>
                        new Date(b.createdAt) - new Date(a.createdAt)
                );

                setActivities(allActivities.slice(0, 5));

            } catch (error) {
                console.error("Recent activity error:", error);
            } finally {
                setActivityLoading(false);
            }
        };

        fetchRecentActivity();
    }, []);

    // Logout admin
    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("admin");
        navigate("/admin/login", { replace: true });
    };

    return (
        <div className="min-h-screen bg-[#f5f5f2] flex">

            {/* Sidebar */}
            <aside className="w-64 bg-[#171717] text-white p-6 hidden md:flex flex-col">

                {/* Company Logo */}
                <div className="mb-12">

                    <Link to="/" className="inline-block">
                        <img
                            src="/logo.png"
                            alt="Le-Casa Deuce"
                            className="w-full max-w-47.5 h-20 object-contain bg-white rounded-md p-2"
                        />
                    </Link>

                    <p className="text-xs text-gray-400 mt-4 tracking-widest">
                        ADMIN PANEL
                    </p>

                </div>

                <nav className="space-y-3">

                    <Link
                        to="/admin"
                        className="flex items-center gap-3 bg-green-700 text-white px-4 py-3 rounded-lg"
                    >
                        <LayoutDashboard size={19} />
                        <span className="text-sm font-medium">
                            Dashboard
                        </span>
                    </Link>

                    <Link
                        to="/admin/enquiries"
                        className="flex items-center gap-3 text-gray-300 hover:bg-white/10 hover:text-green-400 px-4 py-3 rounded-lg transition"
                    >
                        <MessageSquare size={19} />
                        <span className="text-sm">Enquiries</span>
                    </Link>

                    <Link
                        to="/admin/quotes"
                        className="flex items-center gap-3 text-gray-300 hover:bg-white/10 hover:text-green-400 px-4 py-3 rounded-lg transition"
                    >
                        <FileText size={19} />
                        <span className="text-sm">Quote Requests</span>
                    </Link>

                    <Link
                        to="/admin/customers"
                        className="flex items-center gap-3 text-gray-300 hover:bg-white/10 hover:text-green-400 px-4 py-3 rounded-lg transition"
                    >
                        <Users size={19} />
                        <span className="text-sm">Customers</span>
                    </Link>

                    <Link
                        to="/admin/settings"
                        className="flex items-center gap-3 text-gray-300 hover:bg-white/10 hover:text-green-400 px-4 py-3 rounded-lg transition"
                    >
                        <Settings size={19} />
                        <span className="text-sm">Settings</span>
                    </Link>

                </nav>

                {/* Logout */}
                <div className="mt-auto">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 text-gray-300 hover:text-white hover:bg-white/10 px-4 py-3 rounded-lg w-full transition"
                    >
                        <LogOut size={19} />
                        <span className="text-sm">Logout</span>
                    </button>
                </div>

            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 md:p-10">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-5 mb-10">

                    <div>
                        <h2 className="text-3xl font-semibold text-[#171717]">
                            Dashboard
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Welcome to {company.companyName} administration.
                        </p>
                    </div>

                    {/* Admin Details */}
                    <div className="bg-white px-5 py-3 rounded-xl shadow-sm">
                        <p className="text-sm font-medium text-[#171717]">
                            {admin.name}
                        </p>

                        {admin.email && (
                            <p className="text-xs text-gray-500 mt-1">
                                {admin.email}
                            </p>
                        )}

                        <p className="text-xs text-green-700 mt-2">
                            Administrator
                        </p>
                    </div>

                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

                    <div className="bg-white p-6 rounded-2xl shadow-sm">
                        <p className="text-gray-500 text-sm">Total Enquiries</p>
                        <h3 className="text-3xl font-semibold mt-3">
                            {stats.totalEnquiries}
                        </h3>
                        <MessageSquare className="text-green-700 mt-4" size={25} />
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm">
                        <p className="text-gray-500 text-sm">Quote Requests</p>
                        <h3 className="text-3xl font-semibold mt-3">
                            {stats.totalQuotes}
                        </h3>
                        <FileText className="text-green-700 mt-4" size={25} />
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm">
                        <p className="text-gray-500 text-sm">New Enquiries</p>
                        <h3 className="text-3xl font-semibold mt-3">
                            {stats.newEnquiries}
                        </h3>
                        <Users className="text-green-700 mt-4" size={25} />
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm">
                        <p className="text-gray-500 text-sm">Pending Quotes</p>
                        <h3 className="text-3xl font-semibold mt-3">
                            {stats.pendingQuotes}
                        </h3>
                        <FileText className="text-green-700 mt-4" size={25} />
                    </div>

                </div>

                {/* Company Information */}
                <div className="bg-white rounded-2xl shadow-sm mt-10 p-6">

                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-xl font-semibold text-[#171717]">
                                Company Information
                            </h3>
                            <p className="text-gray-500 text-sm mt-1">
                                Your saved business details.
                            </p>
                        </div>

                        <Building2Fallback />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                        <div>
                            <p className="text-xs text-gray-400 mb-2">Company Name</p>
                            <p className="font-medium text-[#171717]">
                                {company.companyName}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-400 mb-2">Company Description</p>
                            <p className="text-gray-700">
                                {company.description || "Not added"}
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <Mail size={18} className="text-green-700" />
                            <div>
                                <p className="text-xs text-gray-400">Email</p>
                                <p className="text-sm text-gray-700">
                                    {company.email || "Not added"}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Phone size={18} className="text-green-700" />
                            <div>
                                <p className="text-xs text-gray-400">Phone</p>
                                <p className="text-sm text-gray-700">
                                    {company.phone || "Not added"}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 sm:col-span-2">
                            <MapPin size={18} className="text-green-700" />
                            <div>
                                <p className="text-xs text-gray-400">Business Location</p>
                                <p className="text-sm text-gray-700">
                                    {company.location || "Not added"}
                                </p>
                            </div>
                        </div>

                    </div>

                    <Link
                        to="/admin/settings"
                        className="inline-block mt-6 text-sm font-medium text-green-700 hover:text-green-900"
                    >
                        Edit Company Settings →
                    </Link>

                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-2xl shadow-sm mt-10 p-6">

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

                        <div>
                            <h3 className="text-xl font-semibold text-[#171717]">
                                Recent Activity
                            </h3>
                            <p className="text-gray-500 text-sm mt-1">
                                Latest customer enquiries and quotation requests.
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <Link
                                to="/admin/enquiries"
                                className="text-sm text-green-700 hover:text-green-900 font-medium"
                            >
                                Enquiries
                            </Link>

                            <Link
                                to="/admin/quotes"
                                className="text-sm text-green-700 hover:text-green-900 font-medium"
                            >
                                Quotes
                            </Link>
                        </div>

                    </div>

                    {activityLoading ? (

                        <div className="py-12 text-center text-gray-500">
                            Loading recent activity...
                        </div>

                    ) : activities.length === 0 ? (

                        <div className="py-12 text-center">
                            <MessageSquare
                                size={40}
                                className="mx-auto text-gray-300"
                            />
                            <p className="text-gray-500 mt-4">
                                No recent activity to display.
                            </p>
                        </div>

                    ) : (

                        <div className="divide-y divide-gray-100">

                            {activities.map((activity) => {

                                const isEnquiry =
                                    activity.activityType === "enquiry";

                                return (
                                    <div
                                        key={`${activity.activityType}-${activity._id}`}
                                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 first:pt-0 last:pb-0"
                                    >

                                        <div className="flex items-start gap-4">

                                            <div className={`p-3 rounded-xl ${
                                                isEnquiry
                                                    ? "bg-blue-50 text-blue-600"
                                                    : "bg-green-50 text-green-700"
                                            }`}>
                                                {isEnquiry ? (
                                                    <MessageSquare size={20} />
                                                ) : (
                                                    <FileText size={20} />
                                                )}
                                            </div>

                                            <div>
                                                <p className="font-medium text-[#171717]">
                                                    {activity.fullName}
                                                </p>

                                                <p className="text-sm text-gray-500 mt-1">
                                                    {isEnquiry
                                                        ? "Submitted a new enquiry"
                                                        : "Submitted a quote request"}
                                                </p>

                                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2">
                                                    <span className="text-xs text-gray-500">
                                                        {activity.email}
                                                    </span>
                                                    <span className="text-xs text-gray-500">
                                                        {activity.productType}
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-2 text-xs text-gray-400 mt-2">
                                                    <Clock size={13} />
                                                    {new Date(
                                                        activity.createdAt
                                                    ).toLocaleString()}
                                                </div>
                                            </div>

                                        </div>

                                        <div className="flex items-center gap-3 sm:justify-end">

                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                activity.status === "Completed"
                                                    ? "bg-green-50 text-green-700"
                                                    : activity.status === "Contacted"
                                                    ? "bg-blue-50 text-blue-700"
                                                    : activity.status === "Quoted"
                                                    ? "bg-purple-50 text-purple-700"
                                                    : "bg-gray-100 text-gray-700"
                                            }`}>
                                                {activity.status || "New"}
                                            </span>

                                            <Link
                                                to={
                                                    isEnquiry
                                                        ? "/admin/enquiries"
                                                        : "/admin/quotes"
                                                }
                                                className="p-2 text-gray-400 hover:text-green-700 hover:bg-green-50 rounded-lg"
                                                title="View records"
                                            >
                                                <ArrowUpRight size={18} />
                                            </Link>

                                        </div>

                                    </div>
                                );
                            })}

                        </div>

                    )}

                </div>

            </main>

        </div>
    );
}

function Building2Fallback() {
    return (
        <div className="bg-green-50 p-3 rounded-xl text-green-700">
            <LayoutDashboard size={21} />
        </div>
    );
}

export default Admin;
