
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";

function Projects() {

    const projects = [
        {
            title: "Contemporary Residential Villa",
            category: "Residential",
            location: "Jammu & Kashmir",
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200"
        },
        {
            title: "Modern Architectural Windows",
            category: "uPVC Windows",
            location: "Jammu & Kashmir",
            image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=1200"
        },
        {
            title: "Elegant Entrance Design",
            category: "uPVC Doors",
            location: "Jammu & Kashmir",
            image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200"
        },
        {
            title: "Minimal Modern Living",
            category: "Residential",
            location: "Jammu & Kashmir",
            image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200"
        },
        {
            title: "Luxury Home Architecture",
            category: "Residential",
            location: "Jammu & Kashmir",
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200"
        },
        {
            title: "Modern Door Collection",
            category: "uPVC Doors",
            location: "Jammu & Kashmir",
            image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200"
        }
    ];

    return (
        <div className="bg-white">

            <Helmet>
                <title>Our Projects | uPVC Windows & Doors | Le-Casa Deuce</title>

                <meta
                    name="description"
                    content="Explore architectural inspiration, residential designs and modern uPVC window and door ideas from Le-Casa Deuce in Jammu & Kashmir."
                />

                <meta
                    property="og:title"
                    content="Our Projects | Le-Casa Deuce"
                />

                <meta
                    property="og:description"
                    content="Discover inspiring architectural spaces and modern window and door designs with Le-Casa Deuce."
                />
            </Helmet>

            {/* Hero Section */}
            <section className="bg-[#242424] py-24 px-6">

                <div className="max-w-7xl mx-auto text-center">

                    <p className="text-sm uppercase tracking-[5px] text-amber-300 mb-5">
                        Our Work & Inspiration
                    </p>

                    <h1 className="text-4xl md:text-6xl font-light text-white">
                        Our Projects
                    </h1>

                    <p className="text-gray-300 max-w-2xl mx-auto mt-6 leading-8">
                        Explore architectural inspiration and discover
                        how thoughtfully designed windows and doors can
                        complement modern living spaces.
                    </p>

                </div>

            </section>

            {/* Projects Gallery */}
            <section className="py-24 px-6">

                <div className="max-w-7xl mx-auto">

                    <div className="mb-14">

                        <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-4">
                            Visual Collection
                        </p>

                        <h2 className="text-3xl md:text-5xl font-light text-gray-900">
                            Spaces That Inspire
                            <span className="font-semibold"> Better Living.</span>
                        </h2>

                        <p className="text-gray-500 max-w-2xl mt-6 leading-7">
                            A collection of architectural and interior
                            design inspiration for your next project.
                        </p>

                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        {projects.map((project, index) => (

                            <div
                                key={index}
                                className="group"
                            >

                                <div className="relative h-80 overflow-hidden">

                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                                    />

                                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"></div>

                                    <div className="absolute bottom-6 left-6">

                                        <p className="text-amber-300 text-xs uppercase tracking-[3px] mb-2">
                                            {project.category}
                                        </p>

                                        <h3 className="text-white text-xl font-medium">
                                            {project.title}
                                        </h3>

                                        <p className="text-gray-200 text-sm mt-2">
                                            {project.location}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* CTA Section */}
            <section className="bg-[#f5f3ef] py-24 px-6 text-center">

                <div className="max-w-3xl mx-auto">

                    <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-5">
                        Your Project Could Be Next
                    </p>

                    <h2 className="text-3xl md:text-5xl font-light text-gray-900">
                        Let's Create Something
                        <span className="font-semibold"> Extraordinary.</span>
                    </h2>

                    <p className="text-gray-600 mt-6 leading-7">
                        Tell us about your home or upcoming project.
                        We'd love to help you explore the possibilities.
                    </p>

                    <Link
                        to="/quote"
                        className="inline-flex items-center gap-3 mt-9 bg-[#242424] text-white px-9 py-4 hover:bg-amber-800 transition"
                    >
                        Discuss Your Project
                        <ArrowRight size={18} />
                    </Link>

                </div>

            </section>

        </div>
    );
}

export default Projects;
