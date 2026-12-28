
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, ArrowRight } from "lucide-react";

function AdminLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const response = await axios.post(
                "http://https://le-casa-deuce-backend-new.onrender.com/api/admin/login",
                {
                    email,
                    password
                }
            );

            if (response.data.success) {

                localStorage.setItem(
                    "adminToken",
                    response.data.token
                );

                localStorage.setItem(
                    "admin",
                    JSON.stringify(response.data.admin)
                );

                navigate("/admin");

            }

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Login failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f5f3ef] flex items-center justify-center px-5">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 md:p-10">

                <div className="text-center mb-8">

                    <h1 className="text-3xl font-semibold tracking-wide text-[#242424]">
                        LeCasa Deuce
                    </h1>

                    <p className="text-xs tracking-[0.3em] text-[#a17c50] mt-2">
                        ADMINISTRATION
                    </p>

                    <div className="w-12 h-12 rounded-full bg-[#f5f0e8] flex items-center justify-center mx-auto mt-7">
                        <LockKeyhole size={22} className="text-[#a17c50]" />
                    </div>

                    <h2 className="text-xl font-semibold mt-4">
                        Welcome Back
                    </h2>

                    <p className="text-sm text-gray-500 mt-2">
                        Sign in to access your admin dashboard.
                    </p>

                </div>

                <form onSubmit={handleLogin} className="space-y-5">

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
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#a17c50]"
                            />

                        </div>

                    </div>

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
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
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
                        {loading ? "Signing in..." : "Sign In"}

                        {!loading && <ArrowRight size={18} />}

                    </button>

                </form>

                <p className="text-center text-xs text-gray-400 mt-8">
                    Secure Administrator Access
                </p>

            </div>

        </div>
    );
}

export default AdminLogin;
