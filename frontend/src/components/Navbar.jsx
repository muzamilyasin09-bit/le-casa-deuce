
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Products", path: "/products" },
        { name: "Projects", path: "/projects" },
        { name: "Contact Us", path: "/contact" }
    ];

    return (
        <nav className="w-full bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">

                <div className="h-20 flex items-center justify-between">

                    {/* Company Logo */}
                    <Link to="/" className="flex items-center">
                        <img
                            src="/logo.png"
                            alt="Le-Casa Deuce"
                            className="h-16 w-auto max-w-47.5 object-contain"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">

                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="text-sm text-gray-600 hover:text-green-700 transition"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <Link
                            to="/quote"
                            className="bg-gray-900 text-white px-6 py-3 text-sm hover:bg-green-700 transition"
                        >
                            Get a Quote
                        </Link>

                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-gray-800"
                        aria-label="Toggle navigation menu"
                    >
                        {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
                    </button>

                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden pb-6 flex flex-col gap-5">

                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                className="text-sm text-gray-700 hover:text-green-700"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <Link
                            to="/quote"
                            onClick={() => setIsMenuOpen(false)}
                            className="bg-gray-900 text-white text-center px-5 py-3 text-sm hover:bg-green-700 transition"
                        >
                            Get a Quote
                        </Link>

                    </div>
                )}

            </div>
        </nav>
    );
}

export default Navbar;
