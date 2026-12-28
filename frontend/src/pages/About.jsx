
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Award, Target, Heart } from "lucide-react";
import { Helmet } from "react-helmet-async";

function About() {

    const values = [
        {
            icon: Award,
            title: "Quality First",
            description:
                "We believe every product should reflect attention to detail, thoughtful design and dependable quality."
        },
        {
            icon: Target,
            title: "Customer Focus",
            description:
                "We aim to understand every customer's requirements and help them find suitable solutions."
        },
        {
            icon: Heart,
            title: "Design with Purpose",
            description:
                "We appreciate designs that combine elegance, functionality and everyday practicality."
        }
    ];

    const commitments = [
        "Thoughtfully selected product solutions",
        "Modern designs for contemporary spaces",
        "Attention to customer requirements",
        "Professional guidance throughout your enquiry"
    ];

    return (
        <div className="bg-white">

            <Helmet>
                <title>About Us | Le-Casa Deuce | uPVC Windows & Doors</title>

                <meta
                    name="description"
                    content="Learn about Le-Casa Deuce, a uPVC windows and doors business serving customers across Jammu & Kashmir. Discover our approach to modern design, quality and customer service."
                />

                <meta
                    property="og:title"
                    content="About Le-Casa Deuce | Our Story"
                />

                <meta
                    property="og:description"
                    content="Discover the values and vision behind Le-Casa Deuce and our uPVC window and door solutions."
                />
            </Helmet>

            {/* Hero Section */}
            <section className="relative min-h-125 flex items-center">

                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000')"
                    }}
                ></div>

                <div className="absolute inset-0 bg-black/60"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 w-full">

                    <p className="text-sm uppercase tracking-[5px] text-amber-300 mb-5">
                        Discover Our Story
                    </p>

                    <h1 className="text-4xl md:text-6xl text-white font-light leading-tight">
                        About LeCasa Deuce
                    </h1>

                    <p className="text-gray-200 max-w-2xl mt-6 leading-8">
                        Bringing together modern design, thoughtful
                        solutions and a passion for creating beautiful
                        living spaces.
                    </p>

                </div>

            </section>

            {/* Company Introduction */}
            <section className="py-24 px-6">

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                    <div className="h-112.5 overflow-hidden">

                        <img
                            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200"
                            alt="Contemporary architectural home"
                            className="w-full h-full object-cover"
                        />

                    </div>

                    <div>

                        <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-4">
                            Who We Are
                        </p>

                        <h2 className="text-3xl md:text-5xl font-light text-gray-900 leading-tight">
                            A Better Perspective
                            <span className="block font-semibold">
                                on Modern Living.
                            </span>
                        </h2>

                        <p className="text-gray-600 leading-8 mt-7">
                            LeCasa Deuce is focused on uPVC windows and
                            doors for modern homes and architectural
                            spaces across Jammu & Kashmir.
                        </p>

                        <p className="text-gray-600 leading-8 mt-4">
                            We believe windows and doors should do more
                            than complete a building. They should
                            complement its architecture, enhance its
                            appearance and serve the needs of everyday
                            living.
                        </p>

                        <p className="text-gray-600 leading-8 mt-4">
                            Our goal is to help customers explore
                            thoughtfully designed solutions that suit
                            their spaces and requirements.
                        </p>

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-3 mt-8 text-gray-900 font-semibold border-b border-amber-700 pb-2 hover:text-amber-700 transition"
                        >
                            Explore Our Products
                            <ArrowRight size={18} />
                        </Link>

                    </div>

                </div>

            </section>

            {/* Mission Section */}
            <section className="bg-[#f7f6f2] py-24 px-6">

                <div className="max-w-4xl mx-auto text-center">

                    <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-5">
                        Our Philosophy
                    </p>

                    <h2 className="text-3xl md:text-5xl font-light text-gray-900 leading-tight">
                        Creating Spaces That Feel
                        <span className="font-semibold"> Like Home.</span>
                    </h2>

                    <p className="text-gray-600 leading-8 mt-8 text-lg">
                        Our vision is to bring elegance and practicality
                        together through carefully considered uPVC
                        window and door solutions. We want every customer
                        to feel confident in the choices they make for
                        their home or project.
                    </p>

                </div>

            </section>

            {/* Company Values */}
            <section className="py-24 px-6">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-16">

                        <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-4">
                            What Matters to Us
                        </p>

                        <h2 className="text-3xl md:text-5xl font-light text-gray-900">
                            The Values Behind
                            <span className="font-semibold"> Our Work.</span>
                        </h2>

                    </div>

                    <div className="grid md:grid-cols-3 gap-8">

                        {values.map((item, index) => {

                            const Icon = item.icon;

                            return (
                                <div
                                    key={index}
                                    className="border border-gray-200 p-9 hover:shadow-lg transition duration-300"
                                >

                                    <Icon
                                        size={32}
                                        className="text-amber-700 mb-7"
                                    />

                                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-600 leading-7">
                                        {item.description}
                                    </p>

                                </div>
                            );
                        })}

                    </div>

                </div>

            </section>

            {/* Commitments */}
            <section className="bg-[#242424] py-24 px-6">

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

                    <div>

                        <p className="text-sm uppercase tracking-[4px] text-amber-300 mb-5">
                            The LeCasa Deuce Approach
                        </p>

                        <h2 className="text-3xl md:text-5xl font-light text-white leading-tight">
                            Thoughtful Choices.
                            <span className="block font-semibold">
                                Meaningful Spaces.
                            </span>
                        </h2>

                        <p className="text-gray-300 leading-8 mt-7">
                            Every space has its own character. We aim
                            to help customers find window and door
                            solutions that complement their vision.
                        </p>

                    </div>

                    <div className="space-y-6">

                        {commitments.map((item, index) => (

                            <div
                                key={index}
                                className="flex items-start gap-4 border-b border-white/20 pb-5"
                            >

                                <CheckCircle
                                    size={22}
                                    className="text-amber-300 shrink-0 mt-1"
                                />

                                <p className="text-white text-lg">
                                    {item}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* CTA */}
            <section className="py-24 px-6 text-center">

                <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-5">
                    Let's Talk About Your Project
                </p>

                <h2 className="text-3xl md:text-5xl font-light text-gray-900 max-w-3xl mx-auto">
                    Your Space Deserves
                    <span className="font-semibold"> Thoughtful Design.</span>
                </h2>

                <p className="text-gray-600 max-w-xl mx-auto mt-6 leading-7">
                    Explore our products or contact us to discuss your
                    requirements.
                </p>

                <Link
                    to="/quote"
                    className="inline-flex items-center gap-3 mt-9 bg-[#242424] text-white px-9 py-4 hover:bg-amber-800 transition"
                >
                    Get in Touch
                    <ArrowRight size={18} />
                </Link>

            </section>

        </div>
    );
}

export default About;
