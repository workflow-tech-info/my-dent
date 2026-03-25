"use client";

import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section id="contact" className="py-32 bg-black">
            <div className="apple-container">
                <div className="flex flex-col lg:flex-row gap-24">
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="apple-heading mb-8">Reach Out.</h2>
                            <p className="apple-subheading mb-16 max-w-md">
                                Ready for your perfect smile? Book an appointment or visit our clinic at LFC Road, Kochi.
                            </p>

                            <div className="space-y-12">
                                <ContactItem
                                    label="Visit"
                                    value="Pottakuzhy Lane, LFC Rd, Kochi, Kerala 682017"
                                />
                                <ContactItem
                                    label="Talk"
                                    value="090376 28770"
                                />
                                <ContactItem
                                    label="Hours"
                                    value="Mon–Sat: 4:00 PM onwards (Call for early slots)"
                                />
                            </div>
                        </motion.div>
                    </div>

                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-[#1d1d1f] p-10 md:p-14 rounded-[40px]"
                        >
                            <form className="space-y-8">
                                <div className="space-y-6">
                                    <input placeholder="Name" className="w-full bg-transparent border-b border-white/10 py-4 text-[19px] focus:border-blue-500 outline-none transition-colors" />
                                    <input placeholder="Phone" type="tel" className="w-full bg-transparent border-b border-white/10 py-4 text-[19px] focus:border-blue-500 outline-none transition-colors" />
                                    <select className="w-full bg-transparent border-b border-white/10 py-4 text-[19px] focus:border-blue-500 outline-none transition-colors appearance-none text-[#86868b]">
                                        <option>Root Canal Treatment</option>
                                        <option>Dental Implants</option>
                                        <option>Orthodontics</option>
                                        <option>General Checkup</option>
                                    </select>
                                    <textarea placeholder="Message" rows={3} className="w-full bg-transparent border-b border-white/10 py-4 text-[19px] focus:border-blue-500 outline-none transition-colors resize-none" />
                                </div>
                                <button className="apple-button w-full py-5 text-[19px]">Send Message</button>
                            </form>
                        </motion.div>
                    </div>
                </div>

                <footer className="mt-40 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[12px] text-[#86868b] uppercase tracking-widest gap-6">
                    <p>© 2026 My Dentist</p>
                    <div className="flex space-x-8">
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="hover:text-white transition-colors">Facebook</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                    </div>
                </footer>
            </div>
        </section>
    );
}

function ContactItem({ label, value }: { label: string, value: string }) {
    return (
        <div className="space-y-2">
            <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#86868b]">{label}</span>
            <p className="text-[21px] font-medium text-white leading-relaxed">{value}</p>
        </div>
    );
}
