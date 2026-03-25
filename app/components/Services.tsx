"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const services = [
    {
        title: "Single-Visit Root Canal",
        description: "Why wait? Our specialists complete complex root canals in just one day with exceptional confidence and skill, ensuring a painless experience.",
        image: "/sequence/services/root canal.jpg"
    },
    {
        title: "Painless Cavity Fillings",
        description: "Using advanced sedation and gentle techniques, we ensure your comfort is the priority. Rated #1 for anxiety-free dental care.",
        image: "/sequence/services/dental implants.jpg" // Reusing or keep as is if no better image
    },
    {
        title: "Global Patient Care",
        description: "Specializing in 'Dental Tourism' for NRIs from Dubai, UK, and beyond. Comprehensive care within tight holiday schedules.",
        image: "/sequence/services/maxillofacial.jpg"
    },
    {
        title: "Cosmetic & Facial Aesthetics",
        description: "From professional scaling and cleaning to smile correction and facial rejuvenation. Get the 'Oscar-level' glow.",
        image: "/sequence/services/teeth whitening.jpg"
    }
];

export default function Services() {
    return (
        <section id="services" className="py-32 bg-[#050505]">
            <div className="apple-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 text-center"
                >
                    <h2 className="apple-heading mb-4">Specialized Care at My Dentist</h2>
                    <p className="apple-subheading max-w-2xl mx-auto">
                        Precision treatments delivered by MDS specialists using the latest digital tools, as praised in 34+ Google reviews.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            className="group relative bg-black rounded-[40px] overflow-hidden border border-white/5 hover:border-white/15 transition-all duration-500"
                        >
                            <div className="aspect-[4/3] relative">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 z-10">
                                    <h3 className="text-xl md:text-[28px] font-semibold text-white mb-2 drop-shadow-md">{service.title}</h3>
                                    <p className="text-sm md:text-[17px] text-white/80 max-w-sm line-clamp-2 md:line-clamp-none transition-all duration-500 drop-shadow-sm">
                                        {service.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <button className="apple-button px-10 py-4 text-[19px]">View All Services</button>
                </div>
            </div>
        </section>
    );
}
