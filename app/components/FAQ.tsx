"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const faqs = [
    {
        question: "Where is the best dental clinic in Kochi located?",
        answer: "My Dentist is situated at Pottakuzhy Lane, LFC Road, making it a central hub for those seeking the best dental clinic in Kochi."
    },
    {
        question: "Does My Dentist offer affordable dental treatment in Ernakulam?",
        answer: "Yes, we provide high-quality yet affordable dental treatment in Ernakulam, ensuring that premium oral healthcare is accessible to everyone."
    },
    {
        question: "Can I get braces treatment with EMI in Kochi?",
        answer: "We offer various orthodontic solutions, including braces treatment with EMI and monthly installment plans for Invisalign and clear aligners."
    },
    {
        question: "Do you provide painless root canal treatment (RCT) in Kochi?",
        answer: "Our endodontists specialize in painless root canal treatment (RCT) in Kochi using modern rotary systems for a quick and comfortable experience."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-32 bg-[#050505]">
            <div className="apple-container flex flex-col lg:flex-row gap-20">
                <div className="lg:w-1/3">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="apple-heading mb-6">Common Questions.</h2>
                        <p className="apple-subheading">Everything you need to know about our dental services in Kochi.</p>
                    </motion.div>
                </div>

                <div className="lg:w-2/3 border-t border-white/10">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border-b border-white/10">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full py-8 text-left flex justify-between items-center group transition-colors"
                            >
                                <span className={`text-[19px] md:text-[21px] font-medium transition-colors ${openIndex === index ? 'text-white' : 'text-[#86868b] group-hover:text-white'}`}>
                                    {faq.question}
                                </span>
                                <span className={`text-2xl font-light text-blue-500 transition-transform duration-500 ${openIndex === index ? 'rotate-45' : ''}`}>+</span>
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                                        className="overflow-hidden"
                                    >
                                        <p className="text-[17px] text-[#86868b] pb-10 leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
