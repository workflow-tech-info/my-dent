"use client";

import { useScroll, useTransform, useMotionValueEvent, motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const TOTAL_FRAMES = 384;

export default function NovusScrollCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const currentIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const promises = [];

            for (let i = 0; i < TOTAL_FRAMES; i++) {
                const promise = new Promise((resolve, reject) => {
                    const img = new Image();
                    img.src = `/sequence/frame_${i}.webp`;
                    img.onload = () => resolve(img);
                    img.onerror = () => reject(`Frame ${i} failed`);
                    loadedImages[i] = img;
                });
                promises.push(promise);
            }

            try {
                await Promise.all(promises);
                setImages(loadedImages);
                setIsLoaded(true);
            } catch (err: any) {
                setError(err.toString());
            }
        };

        loadImages();
    }, []);

    const renderScale = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const img = images[index];
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    useMotionValueEvent(currentIndex, "change", (latest) => {
        if (!isLoaded) return;
        renderScale(Math.floor(latest));
    });

    useEffect(() => {
        const handleResize = () => renderScale(Math.floor(currentIndex.get()));
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isLoaded, images]);

    useEffect(() => {
        if (isLoaded) renderScale(0);
    }, [isLoaded]);

    return (
        <div ref={containerRef} className="relative h-[800vh] bg-black">
            {!isLoaded && (
                <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black">
                    <div className="w-12 h-12 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                </div>
            )}
            <canvas ref={canvasRef} className="sticky top-0 h-screen w-full object-cover" />
            <ScrollOverlay scrollYProgress={scrollYProgress} />
        </div>
    );
}

function ScrollOverlay({ scrollYProgress }: { scrollYProgress: any }) {
    const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
    const opacity2 = useTransform(scrollYProgress, [0.18, 0.25, 0.35, 0.42], [0, 1, 1, 0]);
    const opacity3 = useTransform(scrollYProgress, [0.45, 0.52, 0.62, 0.69], [0, 1, 1, 0]);
    const opacity4 = useTransform(scrollYProgress, [0.72, 0.79, 0.9, 0.95], [0, 1, 1, 0]);

    const y = 20;

    return (
        <div className="fixed inset-0 pointer-events-none z-20 px-8 md:px-16 py-20">
            {/* Slide 1: Main Tagline - Bottom Left */}
            <motion.div
                style={{ opacity: opacity1 }}
                className="absolute bottom-24 left-8 md:left-24 max-w-xl lg:max-w-2xl"
            >
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tighter text-white mb-6">
                    Don’t Just Hide Your Smile.<br />
                    Reinvent It.
                </h1>
                <p className="text-lg md:text-2xl font-medium text-white/50 tracking-tight">
                    Kochi's #1 Destination for Advanced Dental Care
                </p>
            </motion.div>

            {/* Slide 2: Innovation - Top Left */}
            <motion.div
                style={{ opacity: opacity2 }}
                className="absolute top-32 left-8 md:left-24 max-w-3xl"
            >
                <h2 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-6">
                    Expertise Meets<br />Innovation.
                </h2>
                <p className="text-lg md:text-2xl font-medium text-white/50 max-w-xl">
                    Trusted by 5000+ Happy Patients across Kerala.<br />
                    Advanced technologies for an exceptional experience.
                </p>
            </motion.div>

            {/* Slide 3: Location - Top Right  */}
            <motion.div
                style={{ opacity: opacity3 }}
                className="absolute top-32 right-8 md:right-24 text-right max-w-3xl"
            >
                <h2 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-6">
                    Specialized Care<br />in Edappally.
                </h2>
                <div className="h-1 w-24 bg-blue-600 ml-auto mb-6 rounded-full" />
                <p className="text-lg md:text-2xl font-medium text-white/50">
                    Precision Dental Implants & Painless Root Canals.<br />
                    Delivered by MDS specialists with 10+ years experience.
                </p>
            </motion.div>

            {/* Slide 4: CTA - Bottom Right */}
            <motion.div
                style={{ opacity: opacity4 }}
                className="absolute bottom-24 right-8 md:right-24 text-right max-w-2xl"
            >
                <h2 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-6">
                    The Perfect<br />Smile Awaits.
                </h2>
                <p className="text-lg md:text-2xl font-medium text-white/50 mb-10">
                    Located near Changampuzha Park.<br />
                    Your journey to a confident smile begins now.
                </p>
                <button className="apple-button px-10 py-5 text-xl font-semibold shadow-2xl shadow-blue-500/20">
                    Book Appointment
                </button>
            </motion.div>
        </div>
    );
}
