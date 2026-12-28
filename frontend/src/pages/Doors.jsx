
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Helmet } from "react-helmet-async";

function Doors() {

    const features = [
        "Elegant and contemporary designs",
        "Strong and durable construction",
        "Smooth opening and closing",
        "Low maintenance requirements",
        "Designed for modern living spaces"
    ];

    return (
        <div className="bg-white">

            <Helmet>
                <title>uPVC Doors in Jammu & Kashmir | Le-Casa Deuce</title>

                <meta
                    name="description"
                    content="Discover stylish and durable uPVC doors at Le-Casa Deuce. Explore modern door designs for homes and buildings across Jammu & Kashmir. Request a quote today."
                />

                <meta
                    property="og:title"
                    content="Premium uPVC Doors | Le-Casa Deuce"
                />

                <meta
                    property="og:description"
                    content="Explore elegant and functional uPVC doors designed for modern living with Le-Casa Deuce."
                />
            </Helmet>

            {/* Hero Section */}
            <section className="relative h-[65vh] min-h-112.5 flex items-center">

                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000')"
                    }}
                ></div>

                <div className="absolute inset-0 bg-black/55"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">

                    <p className="text-sm uppercase tracking-[5px] text-amber-300 mb-5">
                        LeCasa Deuce Collection
                    </p>

                    <h1 className="text-4xl md:text-6xl font-light text-white max-w-3xl leading-tight">
                        uPVC Doors
                        <span className="block font-semibold">
                            Designed for Modern Living.
                        </span>
                    </h1>

                    <p className="text-gray-200 mt-6 max-w-xl leading-8">
                        Discover stylish and functional uPVC doors that
                        complement your architecture and create a welcoming
                        entrance to your space.
                    </p>

                    <Link
                        to="/quote"
                        className="inline-flex items-center gap-3 mt-9 bg-white text-black px-8 py-4 text-sm font-semibold hover:bg-amber-200 transition"
                    >
                        Request a Quote
                        <ArrowRight size={18} />
                    </Link>

                </div>

            </section>

            {/* Product Introduction */}
            <section className="py-24 px-6">

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                    <div>

                        <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-4">
                            Style Meets Function
                        </p>

                        <h2 className="text-3xl md:text-5xl font-light text-gray-900 leading-tight">
                            The Perfect Entrance
                            <span className="font-semibold block">
                                Starts Here.
                            </span>
                        </h2>

                        <p className="text-gray-600 leading-8 mt-7">
                            At LeCasa Deuce, we believe doors are more than
                            just entrances. They are an important part of
                            your home's character and design.
                        </p>

                        <p className="text-gray-600 leading-8 mt-4">
                            Our uPVC door solutions combine contemporary
                            styling with everyday practicality, helping
                            create beautiful and comfortable spaces.
                        </p>

                        <Link
                            to="/quote"
                            className="inline-flex items-center gap-3 mt-8 text-gray-900 font-semibold border-b border-amber-700 pb-2 hover:text-amber-700 transition"
                        >
                            Get a Free Consultation
                            <ArrowRight size={18} />
                        </Link>

                    </div>

                    <div className="h-112.5 overflow-hidden">

                        <img
                            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200"
                            alt="Modern architectural entrance"
                            className="w-full h-full object-cover"
                        />

                    </div>

                </div>

            </section>

            {/* Features Section */}
            <section className="bg-[#f8f7f4] py-24 px-6">

                <div className="max-w-7xl mx-auto">

                    <div className="max-w-2xl mb-14">

                        <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-4">
                            Why Choose Our Doors
                        </p>

                        <h2 className="text-3xl md:text-5xl font-light text-gray-900">
                            Thoughtful Design.
                            <span className="font-semibold block">
                                Everyday Comfort.
                            </span>
                        </h2>

                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        {features.map((feature, index) => (

                            <div
                                key={index}
                                className="bg-white p-8 border border-gray-100"
                            >

                                <CheckCircle
                                    size={25}
                                    className="text-amber-700 mb-6"
                                />

                                <p className="text-gray-800 text-lg">
                                    {feature}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* CTA Section */}
            <section className="py-24 px-6 text-center">

                <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-5">
                    Let's Build Something Beautiful
                </p>

                <h2 className="text-3xl md:text-5xl font-light text-gray-900 max-w-3xl mx-auto leading-tight">
                    Find the Right Door
                    <span className="font-semibold"> for Your Space.</span>
                </h2>

                <p className="text-gray-500 mt-6 max-w-xl mx-auto leading-7">
                    Tell us about your project and our team can help you
                    explore the right uPVC door solution.
                </p>

                <Link
                    to="/quote"
                    className="inline-flex items-center gap-3 mt-9 bg-[#252525] text-white px-9 py-4 hover:bg-amber-800 transition"
                >
                    Get a Quote
                    <ArrowRight size={18} />
                </Link>

            </section>

        </div>
    );
}

export default Doors;
