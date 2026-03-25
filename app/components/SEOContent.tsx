"use client";

import { motion } from "framer-motion";

export default function SEOContent() {
    return (
        <section className="py-32 bg-black text-[#f5f5f7]">
            <div className="apple-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-24"
                >
                    <h2 className="apple-heading max-w-3xl mb-6">
                        Why Kochi Chooses My Dentist.<br />
                        <span className="text-[#86868b]">Excellence at Pottakuzhy Lane, LFC Road.</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <FeatureCard
                        title="Elite Expertise"
                        content={
                            <>Hosted by a team of <u className="decoration-blue-500">MDS specialists</u>, we provide <u className="decoration-blue-500">advanced oral surgery and orthodontics</u> under one roof.</>
                        }
                        delay={0.1}
                    />
                    <FeatureCard
                        title="Cost-Effective Luxury"
                        content={
                            <>We offer the <u className="decoration-blue-500">best and cost-effective braces treatment in Kochi</u> because premium care shouldn't be a financial burden.</>
                        }
                        delay={0.2}
                    />
                    <FeatureCard
                        title="Painless Innovation"
                        content={
                            <>From <u className="decoration-blue-500">Micro-Endodontics</u> to <u className="decoration-blue-500">Laser Dentistry</u>, we’ve eliminated the "scary" part of going to the dentist.</>
                        }
                        delay={0.3}
                    />
                </div>
            </div>
        </section>
    );
}

function FeatureCard({ title, content, delay }: { title: string, content: any, delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.8 }}
            className="apple-glass p-10 rounded-[30px] flex flex-col h-full hover:border-white/20 transition-colors"
        >
            <h3 className="text-[24px] font-semibold mb-6 text-white">{title}</h3>
            <p className="text-[17px] leading-[1.5] text-[#86868b]">
                {content}
            </p>
        </motion.div>
    );
}
