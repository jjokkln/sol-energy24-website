"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { menue, menuePunkt, RUECKMELDUNG } from '@/lib/motion/presets';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();
    const isHomePage = pathname === '/';
    const isHeaderActive = isScrolled || !isHomePage;

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close menu on route change / resize
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    // Wärmepumpe und Klimatechnik stehen im Konfigurator, waren in der
    // Navigation aber unsichtbar. Jetzt haben sie einen eigenen Einstieg.
    const navLinks = [
        {
            name: "Leistungen",
            href: "/leistungen",
            unter: [
                { name: "Photovoltaik & Speicher", href: "/leistungen" },
                { name: "Wärmepumpe", href: "/leistungen/waermepumpe" },
                { name: "Klimatechnik", href: "/leistungen/klimaanlage" },
            ],
        },
        { name: "Förderung", href: "/foerderung" },
        { name: "Über uns", href: "/ueber-uns" },
    ];

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all border-b",
                isHeaderActive
                    ? "bg-white shadow-sm border-gray-100 py-3"
                    : "bg-transparent border-transparent py-4 md:py-5"
            )}
        >
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group" onClick={() => setIsOpen(false)}>
                        <Image
                            src="/Logo-Sol-Energy24.png"
                            alt="Sol-Energy24 Logo"
                            width={160}
                            height={50}
                            className="h-8 md:h-10 w-auto group-hover:scale-105 transition-transform"
                            priority
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <div key={link.name} className="relative group">
                                <Link
                                    href={link.href}
                                    className={cn(
                                        "text-sm font-medium transition-colors relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[2px] after:bg-amber after:transition-all hover:after:w-full",
                                        isHeaderActive ? "text-steel hover:text-navy" : "text-white/90 hover:text-white"
                                    )}
                                >
                                    {link.name}
                                </Link>

                                {link.unter && (
                                    <div className="invisible absolute left-1/2 top-full z-50 w-60 -translate-x-1/2 pt-4 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                                        <div className="overflow-hidden rounded-[0.5rem] border border-gray-100 bg-white shadow-xl">
                                            {link.unter.map((u) => (
                                                <Link
                                                    key={u.href}
                                                    href={u.href}
                                                    className="block px-4 py-3 text-sm font-medium text-steel transition-colors hover:bg-pearl hover:text-navy"
                                                >
                                                    {u.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Rechte Gruppe: Desktop-Aktionen, Menü-Knopf */}
                    <div className="flex items-center gap-2 md:gap-4">
                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <a
                            href="tel:+4921338688820"
                            className={cn(
                                "flex items-center gap-2 text-sm font-medium transition-colors",
                                isHeaderActive ? "text-steel hover:text-amber-ink" : "text-white hover:text-amber"
                            )}
                        >
                            <Phone className="w-4 h-4" />
                            <span>+49 (0) 2133 / 8688820</span>
                        </a>
                        <Button asChild className="btn-premium rounded-[0.5rem]">
                            <Link href="/konfigurator" data-cta="header_desktop">Energie-Check starten</Link>
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className={cn(
                            "md:hidden p-2 rounded-lg transition-colors",
                            isHeaderActive ? "text-steel" : "text-white"
                        )}
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Menü öffnen"
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            {isOpen ? (
                                <motion.span
                                    key="close"
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={RUECKMELDUNG}
                                    className="block"
                                >
                                    <X className="w-6 h-6" />
                                </motion.span>
                            ) : (
                                <motion.span
                                    key="menu"
                                    initial={{ rotate: 90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: -90, opacity: 0 }}
                                    transition={RUECKMELDUNG}
                                    className="block"
                                >
                                    <Menu className="w-6 h-6" />
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        {...menue}
                        className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-2xl md:hidden"
                    >
                        <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    {...menuePunkt(i)}
                                >
                                    <Link
                                        href={link.href}
                                        className="flex items-center text-lg font-semibold text-navy py-3 border-b border-gray-100 hover:text-amber-ink transition-colors"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                    {link.unter && (
                                        <div className="flex flex-col border-b border-gray-100 pl-4">
                                            {link.unter.slice(1).map((u) => (
                                                <Link
                                                    key={u.href}
                                                    href={u.href}
                                                    className="py-2.5 text-base font-medium text-steel transition-colors hover:text-amber-ink"
                                                    onClick={() => setIsOpen(false)}
                                                >
                                                    {u.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            ))}

                            <motion.div
                                {...menuePunkt(navLinks.length)}
                                className="pt-3 flex flex-col gap-3"
                            >
                                <a
                                    href="tel:+4921338688820"
                                    className="flex items-center justify-center gap-2 py-3 text-navy font-semibold border border-gray-100 rounded-[0.5rem] hover:bg-pearl transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <Phone className="w-4 h-4 text-amber" />
                                    +49 (0) 2133 / 8688820
                                </a>
                                <Button asChild className="w-full btn-premium py-3 text-base rounded-[0.5rem]">
                                    <Link href="/konfigurator" data-cta="header_mobil" onClick={() => setIsOpen(false)}>
                                        Energie-Check starten
                                    </Link>
                                </Button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
