"use client";

import { motion } from "framer-motion";

const reviews = [
    {
        name: "Vivek Madhavan Nair",
        text: "Excellent clinic, good clean friendly and welcoming atmosphere. Great result for my dental implant and other dental issues.",
        date: "3 months ago"
    },
    {
        name: "Aiswarya Raj",
        text: "The root canal treatment was painless and high quality. The doctors explained things very clearly. Highly recommended!",
        date: "2 months ago"
    },
    {
        name: "Rahul Krishnan",
        text: "Best dental clinic in Kochi. The doctors are highly professional and the clinic is equipped with modern technology.",
        date: "1 month ago"
    },
    {
        name: "Sreya Manoj",
        text: "My daughter had a great experience with her pediatric dental checkup. No more fear of dentists for her!",
        date: "4 months ago"
    }
];

export default function Reviews() {
    return (
        <section id="reviews" className="py-32 bg-black">
            <div className="apple-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h2 className="apple-heading mb-4">Patient Stories.</h2>
                    <p className="apple-subheading">Trusted by hundreds of happy families in Kochi.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            className="bg-[#1d1d1f] p-8 rounded-[30px] flex flex-col justify-between hover:bg-[#2d2d2f] transition-colors h-full"
                        >
                            <div>
                                <div className="flex text-yellow-500 mb-6 space-x-1">
                                    {[...Array(5)].map((_, i) => (
                                        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                                <p className="text-[17px] text-[#f5f5f7] leading-relaxed mb-10">"{review.text}"</p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-white">{review.name}</h4>
                                <p className="text-[14px] text-[#86868b]">{review.date}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
