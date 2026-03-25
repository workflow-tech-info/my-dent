"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import BeforeAfterSlider from "./BeforeAfterSlider";

export default function About() {
    return (
        <section id="about" className="py-32 bg-black overflow-hidden">
            <div className="apple-container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="apple-heading mb-8">
                            World-Class Dentistry at<br />
                            <span className="text-white">Pottakuzhy Lane, Kochi</span>
                        </h2>
                        <p className="apple-subheading mb-10 leading-relaxed">
                            Located at LFC Road, My Dentist is a premier dental hub led by expert specialists. We bridge the gap between clinical precision and warm hospitality. Our clinic is impeccably maintained, providing a sterile, calming environment for all your dental needs.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                            {[
                                { title: "MDS Specialists", desc: "Expert care by highly qualified dental surgeons" },
                                { title: "Digital Precision", desc: "Advanced 3D imaging and laser diagnostics" },
                                { title: "Hygienic Standards", desc: "Strict world-class sterilization protocols" },
                                { title: "Care for All Ages", desc: "Painless pediatric and geriatric dentistry" }
                            ].map((item, i) => (
                                <div key={i} className="space-y-2">
                                    <h4 className="text-[19px] font-semibold text-white">{item.title}</h4>
                                    <p className="text-[15px] text-[#86868b]">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative space-y-12"
                    >
                        <div className="relative aspect-video rounded-[30px] overflow-hidden border border-white/10 shadow-2xl">
                            <Image
                                src="/pics/my-dentist-int1.webp"
                                alt="My Dentist Clinic Interior"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>

                        <div className="space-y-8">
                            <BeforeAfterSlider
                                beforeImage="/services/before.jpeg"
                                afterImage="/services/after.png"
                                className="shadow-2xl"
                            />
                            <div className="text-center">
                                <p className="text-[14px] font-mono text-white/50 uppercase tracking-widest mb-2">
                                    Dynamic Results: Swipe to Compare
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
