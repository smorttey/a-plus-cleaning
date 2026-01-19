
"use client";

import { NAV_LINKS, CONTACT_INFO } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100">
            <div className="container-custom flex h-20 items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                    {/* Using a standard img tag for now if Image optimization is tricky with local file initially, but Next/Image is best. */}
                    <div className="relative h-12 w-48 overflow-hidden">

                        <Image
                            src="/logo.jpg"
                            alt="A+ Cleaning Services"
                            fill
                            className="object-contain object-left"
                            priority
                        />

                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`text-base font-medium transition-colors hover:text-[var(--primary)] ${pathname === link.href ? "text-[var(--primary)] font-semibold" : "text-gray-600"
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* CTA Button (Desktop) */}
                <div className="hidden md:flex">
                    <a href={`tel:${CONTACT_INFO.phone}`} className="btn-primary text-sm px-5 py-2">
                        Call: {CONTACT_INFO.phone}
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-gray-600 focus:outline-none"
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    {isOpen ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Nav Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="container-custom flex flex-col py-4 gap-4">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`text-lg font-medium py-2 border-b border-gray-50 last:border-0 ${pathname === link.href ? "text-[var(--primary)]" : "text-gray-700"
                                    }`}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a href={`tel:${CONTACT_INFO.phone}`} className="btn-primary w-full mt-2 text-center">
                            Call Now
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
