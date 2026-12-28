
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import {
    User,
    Mail,
    LockKeyhole,
    ArrowRight
} from "lucide-react";

function AdminSignup() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSignup = async (e) => {
        e.preventDefault();

        try {
            setError("");

            if (formData.password !== formData.confirmPassword) {
                setError("Passwords do not match.");
                return;
            }

            if (formData.password.length < 8) {
                setError("Password must contain at least 8 characters.");
                return;
            }

            setLoading(true);

            const response = await axios.post(
                "http://https://le-casa-deuce-backend-new.onrender.com/api/admin/signup",
                {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password
                }
            );

            if (response.data.success) {
                alert("Admin account created successfully!");
                navigate("/admin/login");
            }

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to create admin account."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f5f3ef] flex items-center justify-center px-5 py-10">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 md:p-10">

                <div className="text-center mb-8">

                    <h1 className="text-3xl font-semibold text-[#242424]">
                        LeCasa Deuce
                    </h1>

                    <p className="text-xs tracking-[0.3em] text-[#a17c50] mt-2">
                        ADMINISTRATION
                    </p>

                    <div className="w-12 h-12 rounded-full bg-[#f5f0e8] flex items-center justify-center mx-auto mt-7">
                        <LockKeyhole size={22} className="text-[#a17c50]" />
                    </div>

                    <h2 className="text-xl font-semibold mt-4">
                        Create Admin Account
                    </h2>

                    <p className="text-sm text-gray-500 mt-2">
                        Set up your administrator credentials.
                    </p>

                </div>

                <form onSubmit={handleSignup} className="space-y-5">

                    {/* Name */}
                    <div>

                        <label className="text-sm font-medium text-gray-700">
                            Full Name
                        </label>

                        <div className="relative mt-2">

                            <User
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required
                                className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#a17c50]"
                            />

                        </div>

                    </div>

                    {/* Email */}
                    <div>

                        <label className="text-sm font-medium text-gray-700">
                            Email Address
                        </label>

                        <div className="relative mt-2">

                            <Mail
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                                className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#a17c50]"
                            />

                        </div>

                    </div>

                    {/* Password */}
                    <div>

                        <label className="text-sm font-medium text-gray-700">
                            Password
                        </label>

                        <div className="relative mt-2">

                            <LockKeyhole
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create a password"
                                required
                                className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#a17c50]"
                            />

                        </div>

                    </div>

                    {/* Confirm Password */}
                    <div>

                        <label className="text-sm font-medium text-gray-700">
                            Confirm Password
                        </label>

                        <div className="relative mt-2">

                            <LockKeyhole
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm your password"
                                required
                                className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#a17c50]"
                            />

                        </div>

                    </div>

                    {error && (
                        <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#242424] hover:bg-[#a17c50] text-white py-3 rounded-lg flex items-center justify-center gap-2 transition disabled:opacity-60"
                    >
                        {loading ? "Creating Account..." : "Create Admin Account"}

                        {!loading && <ArrowRight size={18} />}

                    </button>

                </form>

                <p className="text-center text-xs text-gray-400 mt-8">
                    Initial administrator setup
                </p>

                <p className="text-center text-sm text-gray-500 mt-3">
                    Already registered?{" "}
                    <Link
                        to="/admin/login"
                        className="text-[#a17c50] font-medium hover:underline"
                    >
                        Login
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default AdminSignup;
