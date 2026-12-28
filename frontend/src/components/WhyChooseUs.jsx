import {
    ShieldCheck,
    Palette,
    Leaf,
    Headset
} from "lucide-react";

function WhyChooseUs() {

    const features = [
        {
            icon: ShieldCheck,
            title: "Premium Quality",
            description:
                "Thoughtfully selected uPVC solutions designed for durability and everyday performance."
        },
        {
            icon: Palette,
            title: "Modern Designs",
            description:
                "Elegant window and door styles that complement contemporary architecture."
        },
        {
            icon: Leaf,
            title: "Energy Efficiency",
            description:
                "Designed to help improve indoor comfort and reduce unwanted heat transfer."
        },
        {
            icon: Headset,
            title: "Professional Service",
            description:
                "Dedicated assistance to help you choose the right solutions for your space."
        }
    ];

    return (
        <section className="py-24 bg-white">

            <div className="max-w-7xl mx-auto px-6 lg:px-10">

                {/* Heading */}
                <div className="max-w-2xl mb-16">

                    <p className="text-sm uppercase tracking-[4px] text-amber-700 mb-4">
                        The LeCasa Difference
                    </p>

                    <h2 className="text-3xl md:text-5xl font-semibold text-gray-900 leading-tight mb-6">
                        More Than Windows.
                        <span className="block text-amber-700">
                            A Better Way to Live.
                        </span>
                    </h2>

                    <p className="text-gray-500 leading-8">
                        We believe every detail matters. From thoughtful
                        designs to reliable solutions, LeCasa Deuce
                        brings together style, comfort and functionality.
                    </p>

                </div>

                {/* Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                    {features.map((feature, index) => {

                        const Icon = feature.icon;

                        return (
                            <div
                                key={index}
                                className="border-t border-gray-200 pt-8 group"
                            >

                                <div className="w-14 h-14 bg-[#f7f4ee] flex items-center justify-center mb-7 group-hover:bg-amber-700 transition duration-300">

                                    <Icon
                                        size={27}
                                        className="text-amber-700 group-hover:text-white transition"
                                        strokeWidth={1.5}
                                    />

                                </div>

                                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                    {feature.title}
                                </h3>

                                <p className="text-gray-500 leading-7 text-sm">
                                    {feature.description}
                                </p>

                            </div>
                        );
                    })}

                </div>

            </div>

        </section>
    );
}

export default WhyChooseUs;
