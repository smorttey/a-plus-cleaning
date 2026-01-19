
import Section from "@/components/ui/Section";
import { CONTACT_INFO } from "@/lib/data";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us | A+ Cleaning Services",
    description: "Get in touch with A+ Cleaning Services. Call or WhatsApp us for a free quote.",
};

export default function ContactPage() {
    return (
        <main>
            <section className="bg-zinc-900 text-white py-20">
                <div className="container-custom text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
                    <p className="text-xl text-zinc-300 max-w-2xl mx-auto">
                        Ready to book a cleaning? Get in touch today.
                    </p>
                </div>
            </section>

            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Details */}
                    <div>
                        <h2 className="section-title">Get In Touch</h2>
                        <p className="text-gray-600 mb-8">
                            We are available Monday through Saturday to answer your questions and schedule services.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-blue-50 p-3 rounded-lg text-[var(--primary)]">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900">Phone</h3>
                                    <p className="text-gray-600">{CONTACT_INFO.phoneDisplay}</p>
                                    <a href={`tel:${CONTACT_INFO.phone}`} className="text-sm text-[var(--primary)] hover:underline">Call now</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-green-50 p-3 rounded-lg text-[var(--secondary)]">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900">WhatsApp</h3>
                                    <p className="text-gray-600">{CONTACT_INFO.phoneDisplay}</p>
                                    <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} className="text-sm text-[var(--secondary)] hover:underline">Chat now</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-zinc-100 p-3 rounded-lg text-zinc-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900">Location</h3>
                                    <p className="text-gray-600">{CONTACT_INFO.address}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-zinc-100 p-3 rounded-lg text-zinc-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900">Hours</h3>
                                    <p className="text-gray-600">{CONTACT_INFO.workingHours}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map & CTA */}
                    <div className="flex flex-col h-full min-h-[400px]">
                        {/* Map Placeholder */}
                        <div className="flex-grow bg-zinc-200 rounded-2xl flex items-center justify-center text-zinc-500 mb-8 relative overflow-hidden">
                            <div className="absolute inset-0 bg-cover bg-center opacity-30 bg-[url('https://images.unsplash.com/photo-1577412647305-991150c7d163?q=80&w=2070&auto=format&fit=crop')]"></div>
                            <div className="relative z-10 bg-white/80 p-6 rounded-xl text-center">
                                <p className="font-bold mb-2">Google Map Integration</p>
                                <p className="text-sm">Location: {CONTACT_INFO.address}</p>
                            </div>
                        </div>

                        <div className="bg-[var(--primary)] text-white p-8 rounded-2xl text-center">
                            <h3 className="text-2xl font-bold mb-2">Ready to clean?</h3>
                            <p className="mb-6 opacity-90">Get a free quote in minutes via WhatsApp.</p>
                            <a href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent("Hi, I want to book a cleaning service.")}`} className="inline-block bg-white text-[var(--primary)] font-bold py-3 px-8 rounded-full hover:bg-zinc-100 transition-colors">
                                Message Us Now
                            </a>
                        </div>
                    </div>
                </div>
            </Section>
        </main>
    );
}
