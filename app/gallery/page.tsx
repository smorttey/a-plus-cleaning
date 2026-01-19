
import Section from "@/components/ui/Section";
import { CONTACT_INFO } from "@/lib/data";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Gallery | A+ Cleaning Services",
    description: "View our portfolio of cleaning projects in Accra. Before and after photos of our work.",
};

export default function GalleryPage() {
    // Placeholder images array (in a real scenario, this would be a list of actual URLs)
    const images = Array.from({ length: 9 }).map((_, i) => ({
        id: i,
        alt: `Project ${i + 1}`,
        // Using a reliable placeholder service for now
        src: `https://placehold.co/600x400/e2e8f0/64748b?text=Clean+Project+${i + 1}`
    }));

    return (
        <main>
            <section className="bg-zinc-900 text-white py-20">
                <div className="container-custom text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Gallery</h1>
                    <p className="text-xl text-zinc-300 max-w-2xl mx-auto">
                        A glimpse of our professional cleaning work.
                    </p>
                </div>
            </section>

            <Section>
                {/* Filter Tabs (Static for now) */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {["All", "Residential", "Office", "Construction", "Fumigation"].map((tab, idx) => (
                        <button
                            key={tab}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${idx === 0
                                ? "bg-[var(--primary)] text-white"
                                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {images.map((img) => (
                        <div key={img.id} className="group relative aspect-video bg-zinc-100 rounded-xl overflow-hidden cursor-pointer">
                            {/* Next Image would be better here, but standard img for simple placeholder handling */}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-white font-medium px-4 py-2 border border-white rounded-full">View</span>
                            </div>
                        </div>
                    ))}
                </div>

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
