import { Link } from "react-router-dom";
import { ArrowRight, MoveRight } from "lucide-react";

function Hero() {
    return (
        <section className="relative min-h-162.5 flex items-center overflow-hidden">

            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000')"
                }}
            ></div>

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Hero Content */}
            <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10 py-24">

                <div className="max-w-3xl">

                    <p className="text-sm uppercase tracking-[5px] text-amber-300 mb-6">
                        Luxury Windows & Doors
                    </p>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-tight mb-8">
                        Where Elegance
                        <br />
                        Meets <span className="text-amber-300">Innovation.</span>
                    </h1>

                    <p className="text-gray-200 text-base md:text-lg leading-8 max-w-xl mb-10">
                        Transform your spaces with premium uPVC windows
                        and doors, thoughtfully designed for modern living,
                        lasting comfort and timeless elegance.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-4">

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-3 bg-amber-700 hover:bg-amber-600 text-white px-7 py-4 text-sm transition"
                        >
                            Explore Products
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            to="/quote"
                            className="inline-flex items-center gap-3 border border-white/70 hover:bg-white hover:text-gray-900 text-white px-7 py-4 text-sm transition"
                        >
                            Get a Quote
                            <MoveRight size={18} />
                        </Link>

                    </div>

                </div>

            </div>

            {/* Bottom Label */}
            <div className="absolute bottom-8 right-10 hidden md:block">
                <p className="text-xs tracking-[4px] uppercase text-white/70">
                    Crafted for Modern Living
                </p>
            </div>

        </section>
    );
}

export default Hero;
