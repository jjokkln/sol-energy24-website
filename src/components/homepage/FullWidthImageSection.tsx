import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface FullWidthImageSectionProps {
    imageSrc: string;
    title: string;
    description: string;
    buttonText?: string;
    buttonHref?: string;
}

export function FullWidthImageSection({ imageSrc, title, description, buttonText, buttonHref }: FullWidthImageSectionProps) {
    return (
        <section className="relative w-full h-[600px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Image
                    src={imageSrc}
                    alt=""
                    fill
                    className="object-cover"
                    quality={100}
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl font-heading transform perspective-1000 rotate-x-10">
                    {title}
                </h2>
                <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto drop-shadow-lg font-medium">
                    {description}
                </p>
                {buttonText && buttonHref && (
                    <Link
                        href={buttonHref}
                        className="inline-flex items-center gap-2 bg-gradient-to-br from-amber to-amber-dark text-[#1a2332] font-bold px-8 py-4 rounded-[0.5rem] shadow-[0_4px_16px_rgba(232,160,32,0.30)] transition-all hover:scale-[1.02] mt-8"
                    >
                        {buttonText}
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                )}
            </div>
        </section>
    );
}
