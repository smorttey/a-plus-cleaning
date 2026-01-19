
import Section from "@/components/ui/Section";
import { CONTACT_INFO } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | A+ Cleaning Services",
    description: "Learn about A+ Cleaning Services, our mission, and our professional cleaning team in Accra.",
};

export default function AboutPage() {
    return (
        <main>
            {/* Header */}
            <section className="bg-zinc-900 text-white py-20">
                <div className="container-custom text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
                    <p className="text-xl text-zinc-300 max-w-2xl mx-auto">
                        Your trusted partners in cleanliness since 2021.
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-lg bg-zinc-100">
                        {/* Placeholder for About Image */}
                        <div className="absolute inset-0 bg-zinc-200 flex items-center justify-center text-zinc-500">
                            Staff / Team Image
                        </div>
                    </div>
                    <div>
                        <h2 className="section-title">Who We Are</h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            A+ Cleaning Services was established in 2021, born out of the heightened need for hygiene and sanitation following the global pandemic. Based in West Hills Mall, Red Top 1, we serve the greater Accra region with a commitment to excellence.
                        </p>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            We understand that a clean environment is not just about appearance—it's about health, productivity, and peace of mind. Whether it's a post-construction site that needs heavy-duty clearing or a delicate home organizing task, our team treats every space with respect and care.
                        </p>
                        <div className="grid grid-cols-2 gap-6 mt-8">
                            <div className="bg-blue-50 p-4 rounded-xl">
                                <h3 className="font-bold text-[var(--primary)] text-lg mb-1">Meticulous</h3>
                                <p className="text-sm text-gray-600">Attention to detail is our signature.</p>
                            </div>
                            <div className="bg-green-50 p-4 rounded-xl">
                                <h3 className="font-bold text-[var(--secondary)] text-lg mb-1">Reliable</h3>
                                <p className="text-sm text-gray-600">On time, every time.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Our Process */}
            <Section light={false}>
                <div className="text-center mb-16">
                    <h2 className="section-title">How We Work</h2>
                    <p className="section-subtitle">Simple, transparent, and effective.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {[
                        { step: "01", title: "Contact Us", desc: "Call or WhatsApp us with your cleaning needs." },
                        { step: "02", title: "Assessment", desc: "We discuss details or visit for a free quote." },
                        { step: "03", title: "Cleaning", desc: "Our professional team transforms your space." },
                        { step: "04", title: "Done!", desc: "Inspect the work and enjoy your clean space." }
                    ].map((item) => (
                        <div key={item.step} className="relative p-6 bg-white rounded-xl shadow-sm text-center">
                            <div className="text-5xl font-black text-gray-100 absolute top-2 right-4 z-0 pointer-events-none">{item.step}</div>
                            <div className="relative z-10">
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="text-gray-600 text-sm">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-12 text-center">
                    <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} className="btn-primary">
                        Start with a Free Quote
                    </a>
                </div>
            </Section>
        </main>
    );
}
