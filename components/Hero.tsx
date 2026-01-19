
import Link from "next/link";
import { CONTACT_INFO } from "@/lib/data";

export default function Hero() {
    return (
        <section className="relative bg-zinc-900 text-white min-h-[80vh] flex items-center justify-center overflow-hidden">
            {/* Background with Overlay */}
            <div className="absolute inset-0 z-0">
                {/* Placeholder for Hero Image - using a gradient for now, can perform image generation later or ask user */}
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/90 to-zinc-900/40 z-10"></div>
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581578731117-104f2a41272c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-50"></div>
            </div>

            <div className="container-custom relative z-20 text-center md:text-left">
                <div className="max-w-3xl">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
                        Experience A+ Cleanliness <br className="hidden md:block" />
                        <span className="text-[var(--primary)]">For Your Home & Office</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-zinc-200 mb-8 max-w-2xl leading-relaxed">
                        Professional cleaning services in Accra. We sweep, scrub, and sanitize so you don't have to.
                        Reliable, thorough, and trusted since 2021.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                        <a
                            href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent("Hi, I'd like to get a quote.")}`}
                            className="btn-primary flex items-center gap-2 group"
                        >
                            <span>Get a Free Quote</span>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 group-hover:translate-x-1 transition-transform">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                        </a>
                        <a
                            href={`tel:${CONTACT_INFO.phone}`}
                            className="btn-outline border-white text-white hover:bg-white hover:text-zinc-900"
                        >
                            Call Us: {CONTACT_INFO.phoneDisplay}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
