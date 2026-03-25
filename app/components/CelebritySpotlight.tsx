"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function CelebritySpotlight() {
    return (
        <section className="py-32 bg-black overflow-hidden border-y border-white/5">
            <div className="apple-container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-blue-500 font-mono tracking-[0.2em] text-[12px] uppercase mb-6 block">
                            Celebrity Social Proof
                        </span>
                        <h2 className="apple-heading mb-8">
                            Trusted by the Best:<br />
                            <span className="text-white">Our Celebrity Smile Gallery</span>
                        </h2>
                        
                        <div className="relative mb-8">
                            <span className="text-[60px] font-serif text-blue-500/20 absolute -top-8 -left-4">"</span>
                            <p className="text-[24px] md:text-[28px] leading-relaxed text-[#f5f5f7] italic font-light relative z-10">
                                Both Dental and Facial cleaning made me feel refreshed and glowing...
                            </p>
                        </div>
                        
                        <div className="mb-10">
                            <p className="text-[19px] font-semibold text-white">Resul Pookutty</p>
                            <p className="text-[#86868b]">Academy Award (Oscar) Winner</p>
                        </div>

                        <p className="text-[17px] text-[#86868b] leading-relaxed max-w-xl">
                            We were honored to serve Mr. Pookutty, ensuring his smile remains as brilliant as his craft. 
                            At My Dentist, every patient receives the same 'Oscar-level' attention to detail.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative aspect-square rounded-[40px] overflow-hidden border border-white/10"
                    >
                        <Image
                            src="/pics/rasool.webp"
                            alt="Resul Pookutty at My Dentist"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
