"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id.toLowerCase());
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            setIsMobileMenuOpen(false);
        }
    };

    const navLinks = ["Home", "Services", "Reviews", "About", "FAQ", "Contact"];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled ? "apple-glass py-3" : "bg-transparent py-5"
                }`}
        >
            <div className="apple-container flex justify-between items-center">
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="text-[21px] font-semibold tracking-tight text-white/90 hover:text-white transition-colors"
                >
                    My Dentist
                </button>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-10">
                    {navLinks.map((item) => (
                        <button
                            key={item}
                            onClick={() => scrollToSection(item)}
                            className="text-[12px] font-medium text-white/70 hover:text-white transition-colors uppercase tracking-widest"
                        >
                            {item}
                        </button>
                    ))}
                    <button className="apple-button">Book Now</button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden text-white/90 p-2"
                >
                    <div className="w-6 h-5 flex flex-col justify-between">
                        <span className={`h-[2px] w-full bg-current transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <span className={`h-[2px] w-full bg-current transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
                        <span className={`h-[2px] w-full bg-current transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                    </div>
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden apple-glass overflow-hidden"
                    >
                        <div className="apple-container py-8 flex flex-col space-y-6">
                            {navLinks.map((item) => (
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(item)}
                                    className="text-[24px] font-semibold text-white/90 text-left"
                                >
                                    {item}
                                </button>
                            ))}
                            <button className="apple-button w-full py-4 text-[19px]">Book Appointment</button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
