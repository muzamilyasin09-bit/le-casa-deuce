import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function ProductsSection() {

    return (
        <section className="py-24 bg-[#faf9f6]">

            <div className="max-w-7xl mx-auto px-6 lg:px-10">

                {/* Section Heading */}
                <div className="text-center max-w-2xl mx-auto mb-16">

                    <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-4">
                        Our Collections
                    </p>

                    <h2 className="text-3xl md:text-5xl font-semibold text-gray-900 mb-6">
                        Designed Around
                        <span className="text-amber-700"> Your Lifestyle</span>
                    </h2>

                    <p className="text-gray-500 leading-8">
                        Explore our thoughtfully designed uPVC windows
                        and doors, combining modern aesthetics with
                        everyday performance.
                    </p>

                </div>

                {/* Product Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Windows */}
                    <div className="group relative h-120 overflow-hidden">

                        <img
                            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200"
                            alt="Modern home with large windows"
                            className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>

                        <div className="absolute bottom-0 left-0 p-8 md:p-10">

                            <p className="text-amber-300 text-xs tracking-[4px] uppercase mb-3">
                                Collection 01
                            </p>

                            <h3 className="text-3xl md:text-4xl text-white font-semibold mb-4">
                                uPVC Windows
                            </h3>

                            <p className="text-gray-200 leading-7 max-w-md mb-6">
                                Bring natural light, comfort and
                                contemporary elegance into your home.
                            </p>

                            <Link
                                to="/products/windows"
                                className="inline-flex items-center gap-3 text-white border-b border-amber-300 pb-2 hover:text-amber-300 transition"
                            >
                                Explore Windows
                                <ArrowUpRight size={18} />
                            </Link>

                        </div>

                    </div>

                    {/* Doors */}
                    <div className="group relative h-120 overflow-hidden">

                        <img
                            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200"
                            alt="Modern luxury home entrance"
                            className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>

                        <div className="absolute bottom-0 left-0 p-8 md:p-10">

                            <p className="text-amber-300 text-xs tracking-[4px] uppercase mb-3">
                                Collection 02
                            </p>

                            <h3 className="text-3xl md:text-4xl text-white font-semibold mb-4">
                                uPVC Doors
                            </h3>

                            <p className="text-gray-200 leading-7 max-w-md mb-6">
                                Make a lasting impression with stylish,
                                secure and durable door solutions.
                            </p>

                            <Link
                                to="/products/doors"
                                className="inline-flex items-center gap-3 text-white border-b border-amber-300 pb-2 hover:text-amber-300 transition"
                            >
                                Explore Doors
                                <ArrowUpRight size={18} />
                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default ProductsSection;
