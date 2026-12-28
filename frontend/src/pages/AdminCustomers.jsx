import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import {
    ArrowLeft,
    Users,
    Search,
    RefreshCw,
    Mail,
    Phone,
    MapPin
} from "lucide-react";

function AdminCustomers() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    // Admin authentication
    const getAuthConfig = () => {
        const token = localStorage.getItem("adminToken");

        return {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };
    };

    // Fetch enquiries and quotes
    const fetchCustomers = async () => {
        try {
            const [enquiryResponse, quoteResponse] = await Promise.all([
                axios.get(
                    "http://https://le-casa-deuce-backend-new.onrender.com/api/enquiry/all",
                    getAuthConfig()
                ),
                axios.get(
                    "http://https://le-casa-deuce-backend-new.onrender.com/api/quote/all",
                    getAuthConfig()
                )
            ]);

            const enquiries = enquiryResponse.data.enquiries || [];
            const quotes = quoteResponse.data.quotes || [];

            const customerMap = new Map();

            const addCustomer = (record, source) => {
                const email = record.email?.toLowerCase().trim();
                const phone = record.phone?.trim();

                const key = email || phone || record._id;

                if (!customerMap.has(key)) {
                    customerMap.set(key, {
                        fullName: record.fullName,
                        email: record.email,
                        phone: record.phone,
                        location: record.location,
                        enquiryCount: 0,
                        quoteCount: 0,
                        lastActivity: record.createdAt
                    });
                }

                const customer = customerMap.get(key);

                if (source === "enquiry") {
                    customer.enquiryCount += 1;
                } else {
                    customer.quoteCount += 1;
                }

                if (
                    new Date(record.createdAt) >
                    new Date(customer.lastActivity)
                ) {
                    customer.lastActivity = record.createdAt;
                    customer.fullName = record.fullName;
                    customer.location = record.location;
                }
            };

            enquiries.forEach((enquiry) => {
                addCustomer(enquiry, "enquiry");
            });

            quotes.forEach((quote) => {
                addCustomer(quote, "quote");
            });

            const customerList = Array.from(customerMap.values());

            customerList.sort(
                (a, b) =>
                    new Date(b.lastActivity) -
                    new Date(a.lastActivity)
            );

            setCustomers(customerList);

        } catch (error) {
            console.error("Customers fetching error:", error);
            alert("Unable to load customer information.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    // Search customers
    const filteredCustomers = customers.filter((customer) =>
        [
            customer.fullName,
            customer.email,
            customer.phone,
            customer.location
        ]
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#f5f5f2] p-6 md:p-10">

            <div className="max-w-7xl mx-auto">

                {/* Back button */}
                <Link
                    to="/admin"
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-black mb-8"
                >
                    <ArrowLeft size={18} />
                    Back to Dashboard
                </Link>

                {/* Heading */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

                    <div>
                        <div className="flex items-center gap-3">
                            <Users
                                size={30}
                                className="text-[#b69b74]"
                            />

                            <h1 className="text-3xl font-semibold text-[#171717]">
                                Customers
                            </h1>
                        </div>

                        <p className="text-gray-500 mt-2">
                            View and manage customers who have contacted your business.
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setLoading(true);
                            fetchCustomers();
                        }}
                        className="flex items-center justify-center gap-2 bg-[#171717] text-white px-5 py-3 rounded-lg hover:bg-[#333]"
                    >
                        <RefreshCw size={17} />
                        Refresh
                    </button>

                </div>

                {/* Customer count */}
                <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                    <p className="text-sm text-gray-500">
                        Total Unique Customers
                    </p>

                    <h2 className="text-3xl font-semibold text-[#171717] mt-2">
                        {customers.length}
                    </h2>
                </div>

                {/* Search */}
                <div className="bg-white p-5 rounded-2xl shadow-sm mb-6">

                    <div className="relative w-full sm:max-w-md">

                        <Search
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            placeholder="Search name, email, phone..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#b69b74]"
                        />

                    </div>

                </div>

                {/* Customer list */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

                    {loading ? (

                        <div className="py-20 text-center text-gray-500">
                            Loading customers...
                        </div>

                    ) : filteredCustomers.length === 0 ? (

                        <div className="py-20 text-center">

                            <Users
                                size={40}
                                className="mx-auto text-gray-300"
                            />

                            <p className="text-gray-500 mt-4">
                                No customers found.
                            </p>

                        </div>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-[#f8f8f6] border-b border-gray-100">

                                    <tr>
                                        <th className="px-6 py-4 text-sm font-semibold">
                                            Customer
                                        </th>

                                        <th className="px-6 py-4 text-sm font-semibold">
                                            Contact Details
                                        </th>

                                        <th className="px-6 py-4 text-sm font-semibold">
                                            Location
                                        </th>

                                        <th className="px-6 py-4 text-sm font-semibold">
                                            Enquiries
                                        </th>

                                        <th className="px-6 py-4 text-sm font-semibold">
                                            Quote Requests
                                        </th>

                                        <th className="px-6 py-4 text-sm font-semibold">
                                            Last Activity
                                        </th>
                                    </tr>

                                </thead>

                                <tbody className="divide-y divide-gray-100">

                                    {filteredCustomers.map((customer, index) => (

                                        <tr
                                            key={customer.email || customer.phone || index}
                                            className="hover:bg-gray-50"
                                        >

                                            <td className="px-6 py-5">
                                                <p className="font-medium text-[#171717]">
                                                    {customer.fullName}
                                                </p>
                                            </td>

                                            <td className="px-6 py-5">

                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <Mail size={14} />
                                                    {customer.email}
                                                </div>

                                                <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                                                    <Phone size={14} />
                                                    {customer.phone}
                                                </div>

                                            </td>

                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <MapPin size={15} />
                                                    {customer.location}
                                                </div>
                                            </td>

                                            <td className="px-6 py-5">
                                                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                                                    {customer.enquiryCount}
                                                </span>
                                            </td>

                                            <td className="px-6 py-5">
                                                <span className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-medium">
                                                    {customer.quoteCount}
                                                </span>
                                            </td>

                                            <td className="px-6 py-5 text-sm text-gray-600">
                                                {new Date(
                                                    customer.lastActivity
                                                ).toLocaleDateString()}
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

export default AdminCustomers;
