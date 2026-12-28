
import { Link } from "react-router-dom";

import {
    ArrowUpRight,
    MapPin,
    Phone,
    Mail
} from "lucide-react";

function Footer() {

    return (
        <footer className="bg-[#171717] text-white">

            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Company */}
                    <div>

                        <Link to="/" className="inline-block mb-5">
                            <img
                                src="/logo.png"
                                alt="Le-Casa Deuce"
                                className="h-20 w-auto max-w-55 object-contain bg-white rounded-sm p-1"
                            />
                        </Link>

                        <p className="text-gray-400 text-sm leading-7 max-w-xs">
                            Bringing elegance, comfort and modern design
                            together through premium uPVC windows and doors.
                        </p>

                    </div>

                    {/* Quick Links */}
                    <div>

                        <h3 className="text-lg font-medium mb-6">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-4 text-sm text-gray-400">

                            <Link to="/" className="hover:text-green-500 transition">
                                Home
                            </Link>

                            <Link to="/about" className="hover:text-green-500 transition">
                                About Us
                            </Link>

                            <Link to="/products" className="hover:text-green-500 transition">
                                Our Products
                            </Link>

                            <Link to="/projects" className="hover:text-green-500 transition">
                                Our Projects
                            </Link>

                            <Link to="/contact" className="hover:text-green-500 transition">
                                Contact Us
                            </Link>

                        </div>

                    </div>

                    {/* Products */}
                    <div>

                        <h3 className="text-lg font-medium mb-6">
                            Our Products
                        </h3>

                        <div className="flex flex-col gap-4 text-sm text-gray-400">

                            <Link to="/products/windows" className="hover:text-green-500 transition">
                                uPVC Windows
                            </Link>

                            <Link to="/products/doors" className="hover:text-green-500 transition">
                                uPVC Doors
                            </Link>

                            <Link to="/quote" className="hover:text-green-500 transition">
                                Request a Quote
                            </Link>

                        </div>

                    </div>

                    {/* Contact */}
                    <div>

                        <h3 className="text-lg font-medium mb-6">
                            Contact Information
                        </h3>

                        <div className="flex flex-col gap-5 text-sm text-gray-400">

                            <div className="flex items-start gap-3">
                                <MapPin size={19} className="text-green-500 shrink-0" />
                                <p>
                                    <span>IGC Lassipora, </span>
                                    <span>Pulwama, </span>
                                    Jammu & Kashmir, India <span>192301.</span>
                                </p>
                            </div>

                            <div className="flex items-start gap-3">
                                <Phone size={19} className="text-green-500 shrink-0" />
                                <p>+91 9320622042, <span>+91 9858005264</span></p>
                            </div>

                            <div className="flex items-start gap-3">
                                <Mail size={19} className="text-green-500 shrink-0" />
                                <p>lecasaeuce@hotmail.com</p>
                            </div>

                        </div>

                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 mt-14 pt-7 flex flex-col md:flex-row items-center justify-between gap-5">

                    <p className="text-gray-500 text-sm text-center">
                        © {new Date().getFullYear()} Le-Casa Deuce. All rights reserved.
                    </p>

                    <p className="text-gray-500 text-sm text-center">
                        Designed & Developed by{" "}
                        <span className="text-green-500 font-medium">
                            Basim Yasin Shah
                        </span>
                    </p>

                    <Link
                        to="/quote"
                        className="text-sm text-green-500 hover:text-green-400 flex items-center gap-2 transition"
                    >
                        Start Your Project
                        <ArrowUpRight size={16} />
                    </Link>

                </div>

            </div>

        </footer>
    );
}

export default Footer;
