"use client";

import Section from "@/components/ui/Section";
import { CONTACT_INFO, GALLERY_ITEMS } from "@/lib/data";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function GalleryPage() {
    const [activeTab, setActiveTab] = useState("All");
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const filteredImages = activeTab === "All"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter(img => img.category === activeTab);

    // Reset selectedIndex if active tab changes to prevent out of bounds
    useEffect(() => {
        setSelectedIndex(null);
    }, [activeTab]);

    // Handle keypresses for navigation (Esc to close, Left/Right arrow to navigate)
    useEffect(() => {
        if (selectedIndex === null) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setSelectedIndex(null);
            } else if (e.key === "ArrowRight") {
                if (selectedIndex < filteredImages.length - 1) {
                    setSelectedIndex(selectedIndex + 1);
                }
            } else if (e.key === "ArrowLeft") {
                if (selectedIndex > 0) {
                    setSelectedIndex(selectedIndex - 1);
                }
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedIndex, filteredImages.length]);

    return (
        <main>
            <section className="bg-zinc-900 text-white py-20">
                <div className="container-custom text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Gallery</h1>
                    <p className="text-xl text-zinc-300 max-w-2xl mx-auto">
                        A glimpse of our professional cleaning work across Accra.
                    </p>
                </div>
            </section>

            <Section>
                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {["All", "Residential", "Office", "Construction", "Fumigation"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${activeTab === tab
                                ? "bg-[var(--primary)] text-white shadow-md shadow-blue-500/20"
                                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredImages.map((img, idx) => (
                        <div 
                            key={img.id} 
                            onClick={() => setSelectedIndex(idx)}
                            className="group relative aspect-video bg-zinc-100 rounded-xl overflow-hidden shadow-sm border border-zinc-100 cursor-pointer"
                        >
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                            {/* Hover info overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <span className="text-white font-bold text-lg">{img.alt}</span>
                                <span className="text-zinc-300 text-sm mt-1">{img.category}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredImages.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-zinc-500">No images available for this category yet.</p>
                    </div>
                )}

                {/* Lightbox Modal */}
                {selectedIndex !== null && filteredImages[selectedIndex] && (
                    <div 
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm transition-opacity duration-300"
                        onClick={() => setSelectedIndex(null)}
                    >
                        {/* Close Button */}
                        <button 
                            className="absolute top-6 right-6 text-white hover:text-zinc-300 p-2.5 rounded-full bg-zinc-900/60 transition-colors z-50 cursor-pointer"
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedIndex(null);
                            }}
                            aria-label="Close lightbox"
                        >
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        {/* Prev Button */}
                        <button 
                            className="absolute left-6 text-white hover:text-zinc-300 p-3 rounded-full bg-zinc-900/60 transition-colors z-50 cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
                            onClick={(e) => {
                                e.stopPropagation();
                                if (selectedIndex > 0) setSelectedIndex(selectedIndex - 1);
                            }}
                            disabled={selectedIndex === 0}
                            aria-label="Previous image"
                        >
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        {/* Next Button */}
                        <button 
                            className="absolute right-6 text-white hover:text-zinc-300 p-3 rounded-full bg-zinc-900/60 transition-colors z-50 cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
                            onClick={(e) => {
                                e.stopPropagation();
                                if (selectedIndex < filteredImages.length - 1) setSelectedIndex(selectedIndex + 1);
                            }}
                            disabled={selectedIndex === filteredImages.length - 1}
                            aria-label="Next image"
                        >
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        {/* Image & Caption Container */}
                        <div 
                            className="relative max-w-4xl max-h-[80vh] w-full h-full flex flex-col items-center justify-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="relative w-full h-full">
                                <Image
                                    src={filteredImages[selectedIndex].src}
                                    alt={filteredImages[selectedIndex].alt}
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                            <div className="text-center mt-4 text-white">
                                <p className="text-xl font-bold">{filteredImages[selectedIndex].alt}</p>
                                <p className="text-sm text-zinc-400 mt-1">{filteredImages[selectedIndex].category} Cleaning</p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="mt-16 text-center">
                    <p className="text-gray-600 mb-4">Want to see more of our recent work?</p>
                    <a href={`https://instagram.com/${CONTACT_INFO.socials.instagram.split('/').pop()}`} target="_blank" rel="noopener noreferrer" className="btn-outline">
                        Follow us on Instagram
                    </a>
                </div>
            </Section>
        </main>
    );
}
