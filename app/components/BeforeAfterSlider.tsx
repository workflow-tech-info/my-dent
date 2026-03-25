"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";

interface BeforeAfterSliderProps {
    beforeImage: string;
    afterImage: string;
    className?: string;
}

export default function BeforeAfterSlider({
    beforeImage,
    afterImage,
    className = "",
}: BeforeAfterSliderProps) {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = useCallback(
        (clientX: number) => {
            if (!containerRef.current) return;

            const rect = containerRef.current.getBoundingClientRect();
            const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
            const percent = (x / rect.width) * 100;

            setSliderPosition(percent);
        },
        []
    );

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        handleMove(e.clientX);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isDragging) return;
        handleMove(e.touches[0].clientX);
    };

    useEffect(() => {
        const handleUp = () => setIsDragging(false);

        if (isDragging) {
            window.addEventListener("mouseup", handleUp);
            window.addEventListener("touchend", handleUp);
        }

        return () => {
            window.removeEventListener("mouseup", handleUp);
            window.removeEventListener("touchend", handleUp);
        };
    }, [isDragging]);

    return (
        <div
            ref={containerRef}
            className={`relative w-full aspect-[4/3] rounded-[40px] overflow-hidden cursor-ew-resize select-none border border-white/10 ${className}`}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
        >
            {/* After Image (Background) */}
            <Image
                src={afterImage}
                alt="After Treatment"
                fill
                className="object-cover"
            />

            {/* Before Image (Foreground - Clipped) */}
            <div
                className="absolute inset-0 w-full h-full overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
                <Image
                    src={beforeImage}
                    alt="Before Treatment"
                    fill
                    className={`object-cover ${beforeImage === afterImage ? "sepia-[0.3] saturate-[0.7] brightness-[0.85]" : ""}`}
                />
            </div>

            {/* Slider Line */}
            <div
                className="absolute inset-y-0 z-20 group"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                <div className="absolute top-1/2 -left-5 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110">
                    <svg
                        className="w-6 h-6 text-black"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M15 19l-7-7 7-7"
                        />
                    </svg>
                    <svg
                        className="w-6 h-6 text-black -ml-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M9 5l7 7-7 7"
                        />
                    </svg>
                </div>
            </div>

            {/* Labels */}
            <div className="absolute top-6 left-6 z-30 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-[12px] font-bold text-white/80 tracking-widest uppercase">
                Before
            </div>
            <div className="absolute top-6 right-6 z-30 px-3 py-1 bg-blue-600/50 backdrop-blur-md rounded-full text-[12px] font-bold text-white tracking-widest uppercase">
                After
            </div>
        </div>
    );
}
