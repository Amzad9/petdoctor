import Image from "next/image";
const services = [
    { title: "Wellness Exams & Preventative Care", img: "/service1.png" },
    { title: "Sick Visits & Diagnostics", img: "/service2.png" },
    { title: "Palliative & Hospice Care", img: "/service3.png" },
];

export function Services() {
    return (
        <>
            <div className="bg-white">
                <h2 className="text-center text-2xl sm:text-3xl font-semibold mb-6 sm:mb-8 text-brand-dark max-w-3xl mx-auto px-4">
                    Providing exceptional in-home veterinary services trusted by pet owners nationwide.
                </h2>
                <section className="py-12 sm:py-16 bg-brand-bg px-6 sm:px-16">
                    <div className="container mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {services.map((item, idx) => (
                                <div key={idx} className="group">
                                    <div className="border-[2.5px] border-black rounded-2xl overflow-hidden mb-6">
                                        <Image
                                            src={item.img}
                                            alt={item.title}
                                            width={500}
                                            height={500}
                                            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                                        />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4 leading-tight">{item.title}</h3>
                                    <p className="text-gray-600 leading-relaxed font-medium">
                                        Providing a comprehensive care wellness exams with preventive care and personalized attention.
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                    {/* Benefit Icons */}

                </section>
                <div className="flex bg-white flex-wrap justify-center gap-8 sm:gap-16 lg:gap-24 py-8 text-lg sm:text-xl lg:text-2xl font-bold text-brand-dark px-4">
                    <div className="flex items-center gap-3 text-center"><img src="/icons/icon5.png" alt="Stress-Free Experience" className="w-10 sm:w-12 h-auto" /> <span>Stress-Free Experience</span></div>
                    <div className="flex items-center gap-3 text-center"><img src="/icons/icon6.png" alt="Flexible Scheduling" className="w-10 sm:w-12 h-auto" /> <span>Flexible Scheduling</span></div>
                    <div className="flex items-center gap-3 text-center"><img src="/icons/icon7.png" alt="Personalized Attention" className="w-10 sm:w-12 h-auto" /> <span>Personalized Attention</span></div>
                </div>
            </div>
        </>

    );
}