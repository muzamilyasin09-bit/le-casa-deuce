
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Helmet } from "react-helmet-async";

function Windows() {

    const features = [
        "Modern architectural designs",
        "Excellent indoor comfort",
        "Low maintenance requirements",
        "Durable everyday performance",
        "Suitable for contemporary homes"
    ];

    return (
        <div className="bg-white">

            <Helmet>
                <title>uPVC Windows in Jammu & Kashmir | Le-Casa Deuce</title>

                <meta
                    name="description"
                    content="Explore premium uPVC windows at Le-Casa Deuce. Discover modern window designs for homes and buildings across Jammu & Kashmir. Request a quote today."
                />

                <meta
                    property="og:title"
                    content="Premium uPVC Windows | Le-Casa Deuce"
                />

                <meta
                    property="og:description"
                    content="Discover modern uPVC window solutions for your home with Le-Casa Deuce."
                />
            </Helmet>

            {/* Page Hero */}
            <section className="relative h-112.5 flex items-center">

                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000')"
                    }}
                />

                <div className="absolute inset-0 bg-black/55" />

                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">

                    <p className="text-amber-300 uppercase tracking-[4px] text-sm mb-5">
                        Our Products
                    </p>

                    <h1 className="text-4xl md:text-6xl font-semibold text-white mb-6">
                        uPVC Windows
                    </h1>

                    <p className="text-gray-200 max-w-xl leading-8">
                        Discover elegant window solutions designed
                        to complement modern architecture and everyday living.
                    </p>

                </div>

            </section>

            {/* Product Introduction */}
            <section className="py-24">

                <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <div>

                        <img
                            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200"
                            alt="Modern home window design"
                            className="w-full h-112.5 object-cover"
                        />

                    </div>

                    <div>

                        <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-5">
                            Designed for Modern Living
                        </p>

                        <h2 className="text-3xl md:text-5xl font-semibold text-gray-900 leading-tight mb-7">
                            Bring More Light
                            <span className="block text-amber-700">
                                Into Your World.
                            </span>
                        </h2>

                        <p className="text-gray-500 leading-8 mb-7">
                            Windows influence the appearance, comfort and
                            atmosphere of every space. Our uPVC window
                            collection focuses on combining contemporary
                            aesthetics with practical functionality.
                        </p>

                        <div className="space-y-4 mb-9">

                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3">

                                    <CheckCircle
                                        size={19}
                                        className="text-amber-700 shrink-0"
                                    />

                                    <p className="text-gray-700 text-sm">
                                        {feature}
                                    </p>

                                </div>
                            ))}

                        </div>

                        <Link
                            to="/quote"
                            className="inline-flex items-center gap-3 bg-gray-900 hover:bg-amber-700 text-white px-7 py-4 text-sm transition"
                        >
                            Request a Quote
                            <ArrowRight size={18} />
                        </Link>

                    </div>

                </div>

            </section>

        </div>
    );
}

export default Windows;
