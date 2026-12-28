
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";

function Products() {

    const products = [
        {
            title: "uPVC Windows",
            description:
                "Discover elegant window solutions designed to complement modern architecture and everyday living.",
            image:
                "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200",
            link: "/products/windows",
            number: "01"
        },
        {
            title: "uPVC Doors",
            description:
                "Explore stylish and functional door solutions that bring character and sophistication to your space.",
            image:
                "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200",
            link: "/products/doors",
            number: "02"
        }
    ];

    return (
        <div className="bg-white">

            <Helmet>
                <title>Our Products | uPVC Windows & Doors | Le-Casa Deuce</title>

                <meta
                    name="description"
                    content="Explore the Le-Casa Deuce collection of premium uPVC windows and doors in Jammu & Kashmir. Discover modern designs for homes and architectural spaces."
                />

                <meta
                    property="og:title"
                    content="uPVC Windows and Doors | Le-Casa Deuce"
                />

                <meta
                    property="og:description"
                    content="Explore modern uPVC window and door collections by Le-Casa Deuce."
                />
            </Helmet>

            {/* Page Hero */}
            <section className="bg-[#f5f3ef] py-24 px-6">

                <div className="max-w-7xl mx-auto text-center">

                    <p className="text-sm uppercase tracking-[5px] text-amber-700 mb-5">
                        LeCasa Deuce
                    </p>

                    <h1 className="text-4xl md:text-6xl font-light text-gray-900">
                        Our Products
                    </h1>

                    <p className="text-gray-600 max-w-2xl mx-auto mt-6 leading-8">
                        Explore our collection of uPVC windows and doors,
                        thoughtfully selected for modern homes and
                        architectural spaces.
                    </p>

                </div>

            </section>

            {/* Product Categories */}
            <section className="py-24 px-6">

                <div className="max-w-7xl mx-auto">

                    <div className="mb-14">

                        <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-4">
                            Explore Our Collection
                        </p>

                        <h2 className="text-3xl md:text-4xl font-light text-gray-900">
                            Designed Around
                            <span className="font-semibold"> Your Space.</span>
                        </h2>

                    </div>

                    <div className="grid md:grid-cols-2 gap-10">

                        {products.map((product) => (

                            <div
                                key={product.number}
                                className="group"
                            >

                                <Link
                                    to={product.link}
                                    className="block relative h-87.5 md:h-112.5 overflow-hidden"
                                >

                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                                    />

                                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent"></div>

                                    <div className="absolute bottom-8 left-8 text-white">

                                        <p className="text-sm tracking-[3px] text-amber-300 mb-3">
                                            COLLECTION {product.number}
                                        </p>

                                        <h3 className="text-3xl md:text-4xl font-light">
                                            {product.title}
                                        </h3>

                                    </div>

                                </Link>

                                <div className="pt-7">

                                    <p className="text-gray-600 leading-7">
                                        {product.description}
                                    </p>

                                    <Link
                                        to={product.link}
                                        className="inline-flex items-center gap-3 mt-6 text-gray-900 font-semibold border-b border-amber-700 pb-2 hover:text-amber-700 transition"
                                    >
                                        Explore Collection
                                        <ArrowRight size={18} />
                                    </Link>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* Bottom CTA */}
            <section className="bg-[#242424] py-20 px-6 text-center">

                <div className="max-w-3xl mx-auto">

                    <p className="text-sm uppercase tracking-[4px] text-amber-300 mb-5">
                        Have a Project in Mind?
                    </p>

                    <h2 className="text-3xl md:text-5xl font-light text-white">
                        Let's Create Something
                        <span className="font-semibold"> Beautiful.</span>
                    </h2>

                    <p className="text-gray-300 mt-6 leading-7">
                        Get in touch with our team to discuss your
                        requirements and explore suitable solutions.
                    </p>

                    <Link
                        to="/quote"
                        className="inline-flex items-center gap-3 mt-9 bg-white text-gray-900 px-9 py-4 hover:bg-amber-200 transition"
                    >
                        Request a Quote
                        <ArrowRight size={18} />
                    </Link>

                </div>

            </section>

        </div>
    );
}

export default Products;
