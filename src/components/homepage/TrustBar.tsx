import Image from 'next/image';
import { Star, ShieldCheck, MapPin, ThumbsUp } from 'lucide-react';


export function TrustBar() {
    const trustItems = [
        {
            icon: <Star className="w-5 h-5 md:w-6 md:h-6 text-amber fill-amber" />,
            text: "Google 5.0 Sterne",
            subtext: "Durchgehend 5-Sterne"
        },
        {
            icon: <ShieldCheck className="w-5 h-5 md:w-6 md:h-6 text-emerald-600" />,
            text: "25 Jahre Garantie",
            subtext: "Auf Produkt & Leistung"
        },
        {
            icon: <MapPin className="w-5 h-5 md:w-6 md:h-6 text-amber" />,
            text: "Region NRW",
            subtext: "Dormagen · Neuss · Köln"
        },
        {
            icon: <ThumbsUp className="w-5 h-5 md:w-6 md:h-6 text-navy" />,
            text: "0% Mehrwertsteuer",
            subtext: "Auf private PV-Anlagen"
        }
    ];

    // Die Dateien in /public/marken sind auf die Logofläche zugeschnitten
    // (kein Weißrand). Die Höhe je Marke gleicht die Seitenverhältnisse aus,
    // sonst wirkt das schmale Tesla-Zeichen riesig und AIKO winzig.
    const partners = [
        { name: "Fronius", src: "/marken/fronius.png", width: 475, height: 134, klasse: "h-6 md:h-8" },
        { name: "BYD", src: "/marken/byd.png", width: 1876, height: 362, klasse: "h-4 md:h-5" },
        { name: "Sungrow", src: "/marken/sungrow.png", width: 1501, height: 329, klasse: "h-6 md:h-8" },
        { name: "Tesla", src: "/marken/tesla.png", width: 543, height: 710, klasse: "h-9 md:h-12" },
        { name: "AIKO", src: "/marken/aiko.png", width: 473, height: 125, klasse: "h-6 md:h-8" },
        { name: "GoodWe", src: "/marken/goodwe.png", width: 286, height: 67, klasse: "h-6 md:h-7" },
    ];

    return (
        <section className="section-white py-10 md:py-12 border-b border-[rgba(15,40,80,0.08)] shadow-sm">
            <div className="container mx-auto px-4 text-center">
                {/* Trust Indicators */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-10 md:mb-16">
                    {trustItems.map((item, index) => (
                        <div key={index} className="flex flex-col items-center text-center space-y-2 group hover:scale-105 transition-transform">
                            <div className="p-3 md:p-4 bg-pearl rounded-[0.5rem] group-hover:bg-pearl/80 transition-colors">
                                {item.icon}
                            </div>
                            <div>
                                <p className="font-bold text-navy text-sm md:text-lg leading-tight">{item.text}</p>
                                <p className="text-xs md:text-sm text-steel font-medium mt-0.5">{item.subtext}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Partner Logos Strip */}
                <div className="pt-6 md:pt-8 border-t border-[rgba(15,40,80,0.08)]">
                    <p className="text-xs md:text-sm font-semibold text-steel uppercase tracking-widest mb-5 md:mb-8">Unsere Premium Partner</p>
                    <ul className="flex flex-wrap justify-center items-center gap-x-10 gap-y-8 md:gap-x-24">
                        {partners.map((partner) => (
                            <li key={partner.name} className="flex items-center">
                                <Image
                                    src={partner.src}
                                    alt={partner.name}
                                    width={partner.width}
                                    height={partner.height}
                                    className={`${partner.klasse} w-auto`}
                                />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
