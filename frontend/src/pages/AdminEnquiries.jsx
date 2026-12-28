
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import {
    ArrowLeft,
    MessageSquare,
    Search,
    Trash2,
    RefreshCw
} from "lucide-react";

function AdminEnquiries() {

    const [enquiries, setEnquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    // Get admin authentication token
    const getAuthConfig = () => {
        const token = localStorage.getItem("adminToken");

        return {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };
    };

    // Fetch all enquiries
    const fetchEnquiries = async () => {
        try {
            const response = await axios.get(
                "http://https://le-casa-deuce-backend-new.onrender.com/api/enquiry/all",
                getAuthConfig()
            );

            if (response.data.success) {
                setEnquiries(response.data.enquiries);
            }

        } catch (error) {
            console.error("Enquiries fetching error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEnquiries();
    }, []);

    // Update enquiry status
    const updateStatus = async (id, status) => {
        try {
            const response = await axios.put(
                `http://https://le-casa-deuce-backend-new.onrender.com/api/enquiry/update/${id}`,
                { status },
                getAuthConfig()
            );

            if (response.data.success) {
                setEnquiries((previous) =>
                    previous.map((enquiry) =>
                        enquiry._id === id
                            ? { ...enquiry, status }
                            : enquiry
                    )
                );
            }

        } catch (error) {
            console.error("Status update error:", error);
            alert("Unable to update enquiry status.");
        }
    };

    // Delete enquiry
    const deleteEnquiry = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this enquiry?"
        );

        if (!confirmDelete) return;

        try {
            const response = await axios.delete(
                `http://https://le-casa-deuce-backend-new.onrender.com/api/enquiry/delete/${id}`,
                getAuthConfig()
            );

            if (response.data.success) {
                setEnquiries((previous) =>
                    previous.filter((enquiry) => enquiry._id !== id)
                );
            }

        } catch (error) {
            console.error("Delete enquiry error:", error);
            alert("Unable to delete enquiry.");
        }
    };

    // Search enquiries
    const filteredEnquiries = enquiries.filter((enquiry) =>
        [
            enquiry.fullName,
            enquiry.email,
            enquiry.phone,
            enquiry.location,
            enquiry.productType
        ]
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#f5f5f2] p-6 md:p-10">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <Link
                    to="/admin"
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-black mb-8"
                >
                    <ArrowLeft size={18} />
                    Back to Dashboard
                </Link>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

                    <div>
                        <div className="flex items-center gap-3">
                            <MessageSquare
                                className="text-[#b69b74]"
                                size={30}
                            />

                            <h1 className="text-3xl font-semibold text-[#171717]">
                                Customer Enquiries
                            </h1>
                        </div>

                        <p className="text-gray-500 mt-2">
                            Manage all customer enquiries received through your website.
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setLoading(true);
                            fetchEnquiries();
                        }}
                        className="flex items-center justify-center gap-2 bg-[#171717] text-white px-5 py-3 rounded-lg hover:bg-[#333]"
                    >
                        <RefreshCw size={17} />
                        Refresh
                    </button>

                </div>

                {/* Search and Count */}
                <div className="bg-white p-5 rounded-2xl shadow-sm mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    <div className="relative w-full sm:max-w-md">

                        <Search
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            placeholder="Search customer, email, phone..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#b69b74]"
                        />

                    </div>

                    <p className="text-sm text-gray-500">
                        Total Enquiries: <strong>{enquiries.length}</strong>
                    </p>

                </div>

                {/* Enquiries Table */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

                    {loading ? (

                        <div className="py-20 text-center text-gray-500">
                            Loading enquiries...
                        </div>

                    ) : filteredEnquiries.length === 0 ? (

                        <div className="py-20 text-center">

                            <MessageSquare
                                size={40}
                                className="mx-auto text-gray-300"
                            />

                            <p className="text-gray-500 mt-4">
                                No enquiries found.
                            </p>

                        </div>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-[#f8f8f6] border-b border-gray-100">

                                    <tr>
                                        <th className="px-6 py-4 text-sm font-semibold">Customer</th>
                                        <th className="px-6 py-4 text-sm font-semibold">Contact</th>
                                        <th className="px-6 py-4 text-sm font-semibold">Location</th>
                                        <th className="px-6 py-4 text-sm font-semibold">Product</th>
                                        <th className="px-6 py-4 text-sm font-semibold">Date</th>
                                        <th className="px-6 py-4 text-sm font-semibold">Status</th>
                                        <th className="px-6 py-4 text-sm font-semibold">Action</th>
                                    </tr>

                                </thead>

                                <tbody className="divide-y divide-gray-100">

                                    {filteredEnquiries.map((enquiry) => (

                                        <tr key={enquiry._id} className="hover:bg-gray-50">

                                            <td className="px-6 py-5">
                                                <p className="font-medium text-[#171717]">
                                                    {enquiry.fullName}
                                                </p>

                                                <p className="text-xs text-gray-400 mt-1">
                                                    {enquiry.email}
                                                </p>
                                            </td>

                                            <td className="px-6 py-5 text-sm text-gray-600">
                                                {enquiry.phone}
                                            </td>

                                            <td className="px-6 py-5 text-sm text-gray-600">
                                                {enquiry.location}
                                            </td>

                                            <td className="px-6 py-5 text-sm text-gray-600">
                                                {enquiry.productType}
                                            </td>

                                            <td className="px-6 py-5 text-sm text-gray-600">
                                                {new Date(enquiry.createdAt).toLocaleDateString()}
                                            </td>

                                            <td className="px-6 py-5">

                                                <select
                                                    value={enquiry.status}
                                                    onChange={(e) =>
                                                        updateStatus(
                                                            enquiry._id,
                                                            e.target.value
                                                        )
                                                    }
                                                    className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#b69b74]"
                                                >
                                                    <option value="New">New</option>
                                                    <option value="Contacted">Contacted</option>
                                                    <option value="Completed">Completed</option>
                                                </select>

                                            </td>

                                            <td className="px-6 py-5">

                                                <button
                                                    onClick={() => deleteEnquiry(enquiry._id)}
                                                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                                                    title="Delete enquiry"
                                                >
                                                    <Trash2 size={18} />
                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default AdminEnquiries;
