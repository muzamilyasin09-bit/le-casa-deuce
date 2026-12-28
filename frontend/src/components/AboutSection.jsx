import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function AboutSection() {

    return (
        <section className="py-24 bg-[#faf9f6]">

            <div className="max-w-7xl mx-auto px-6 lg:px-10">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Image */}
                    <div className="relative">

                        <img
                            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200"
                            alt="Contemporary luxury residential architecture"
                            className="w-full h-112.5 md:h-137.5 object-cover"
                        />

                        <div className="absolute -bottom-6 -right-4 md:-right-6 bg-amber-700 text-white p-7 md:p-10 max-w-55">

                            <p className="text-2xl font-semibold mb-2">
                                LeCasa
                            </p>

                            <p className="text-sm text-amber-100 leading-6">
                                Designed for modern living.
                            </p>

                        </div>

                    </div>

                    {/* Content */}
                    <div className="lg:pl-8">

                        <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-5">
                            About LeCasa Deuce
                        </p>

                        <h2 className="text-3xl md:text-5xl font-semibold text-gray-900 leading-tight mb-7">
                            Creating Spaces
                            <span className="block text-amber-700">
                                Worth Coming Home To.
                            </span>
                        </h2>

                        <p className="text-gray-600 leading-8 mb-6">
                            At LeCasa Deuce, we believe windows and doors
                            are more than architectural elements. They
                            shape the way we experience our homes.
                        </p>

                        <p className="text-gray-500 leading-8 mb-8">
                            Our focus is on bringing together contemporary
                            design, practical functionality and carefully
                            considered uPVC solutions for modern spaces
                            across Jammu & Kashmir.
                        </p>

                        <Link
                            to="/about"
                            className="inline-flex items-center gap-3 bg-gray-900 hover:bg-amber-700 text-white px-7 py-4 text-sm transition"
                        >
                            Discover Our Story
                            <ArrowRight size={18} />
                        </Link>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default AboutSection;
