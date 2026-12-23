'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';
import { motion, useScroll, useTransform } from 'framer-motion';
import { einblenden } from '@/lib/motion/presets';
import { useRef } from 'react';

interface ContentSectionProps {
    title: string;
    description: string;
    imageSrc: string;
    imageAlt: string;
    reversed?: boolean;
    contain?: boolean;
    children?: React.ReactNode;
}

export function ContentSection({ title, description, imageSrc, imageAlt, reversed = false, contain = false, children }: ContentSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", contain ? "5%" : "20%"]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, contain ? 1 : 1.1, 1]);

    return (
        <section ref={sectionRef} className="bg-white overflow-hidden relative">
            <div className={cn(
                "flex flex-col lg:flex-row items-stretch",
                reversed ? "lg:flex-row-reverse" : "lg:flex-row"
            )}>
                {/* Mobile image - shown above text on mobile */}
                <div className={cn(
                    "relative w-full overflow-hidden lg:hidden",
                    contain
                        ? "h-[200px] bg-gray-50"
                        : "h-[240px]"
                )}>
                    <Image
                        src={imageSrc}
                        alt={imageAlt}
                        fill
                        className={contain ? "object-contain p-6" : "object-cover"}
                        sizes="100vw"
                        priority={false}
                    />
                </div>

                {/* Text Content */}
                <div className="flex-1 flex items-center justify-center p-6 md:p-12 lg:p-24 bg-white z-10">
                    <motion.div
                        {...einblenden()}
                        className="max-w-xl w-full space-y-4 md:space-y-8"
                    >
                        <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-black leading-tight">
                            {title}
                        </h2>
                        <p className="text-base md:text-lg lg:text-xl text-black leading-relaxed font-light">
                            {description}
                        </p>
                        {children}
                    </motion.div>
                </div>

                {/* Desktop image - hidden on mobile, shown on lg+ */}
                <div className={cn(
                    "flex-1 relative lg:h-auto w-full overflow-hidden hidden lg:block",
                    contain
                        ? "min-h-[500px] lg:min-h-[600px] bg-gray-50"
                        : "min-h-[400px] lg:min-h-screen"
                )}>
                    <motion.div
                        style={{ y, scale }}
                        className="absolute inset-0 w-full h-full"
                    >
                        <Image
                            src={imageSrc}
                            alt={imageAlt}
                            fill
                            className={contain ? "object-contain p-12 lg:p-20" : "object-cover"}
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            priority={false}
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
