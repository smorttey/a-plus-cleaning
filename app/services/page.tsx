
import Section from "@/components/ui/Section";
import { SERVICES, CONTACT_INFO } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";

export default function ServicesPage() {
    return (
        <main>
            {/* Header */}
            <section className="bg-zinc-900 text-white py-20">
                <div className="container-custom text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
                    <p className="text-xl text-zinc-300 max-w-2xl mx-auto">
                        Comprehensive cleaning solutions for every need.
                    </p>
                </div>
            </section>

            <Section>
                <div className="space-y-24">
                    {SERVICES.map((service, index) => (
                        <div
                            key={service.id}
                            id={service.id}
                            className={`flex flex-col gap-12 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
                                }`}
                        >
                            {/* Image Side */}
                            <div className="w-full md:w-1/2">
                                <div className="relative h-[300px] md:h-[400px] bg-zinc-100 rounded-2xl overflow-hidden shadow-md">
                                    {service.image ? (
                                        <Image
                                            src={service.image}
                                            alt={service.title}
                                            fill
                                            className="object-cover object-center"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 bg-zinc-200 flex items-center justify-center text-zinc-500 font-medium">
                                            Image: {service.title}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Text Side */}
                            <div className="w-full md:w-1/2">
                                <div className="inline-block px-3 py-1 bg-blue-50 text-[var(--primary)] text-sm font-semibold rounded-full mb-4">
                                    Professional Service
                                </div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
                                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                    {service.description}
                                </p>
                                <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-100 mb-8">
                                    <h3 className="font-semibold text-gray-900 mb-2">Perfect For:</h3>
                                    <ul className="text-gray-600 space-y-2">
                                        {/* Dynamic "Perfect For" logic or generic based on ID */}
                                        {service.id === 'post-construction' && (
                                            <>
                                                <li>• Newly built homes & offices</li>
                                                <li>• Renovation projects</li>
                                                <li>• Real estate turnovers</li>
                                            </>
                                        )}
                                        {service.id === 'office' && (
                                            <>
                                                <li>• Corporate headquarters</li>
                                                <li>• Small business offices</li>
                                                <li>• Co-working spaces</li>
                                            </>
                                        )}
                                        {service.id === 'commercial' && (
                                            <>
                                                <li>• Retail stores & Malls</li>
                                                <li>• Warehouses</li>
                                                <li>• Institutions & Schools</li>
                                            </>
                                        )}
                                        {service.id === 'fumigation' && (
                                            <>
                                                <li>• Pest infestations</li>
                                                <li>• Preventive maintenance</li>
                                                <li>• Hygienic sanitization</li>
                                            </>
                                        )}
                                        {service.id === 'residential' && (
                                            <>
                                                <li>• Occupied homes</li>
                                                <li>• Move-in / Move-out</li>
                                                <li>• Seasonal deep cleans</li>
                                            </>
                                        )}
                                    </ul>
                                </div>
                                {service.images && service.images.length > 1 && (
                                    <div className="mb-8">
                                        <h4 className="text-sm font-semibold text-gray-700 mb-3">Service Gallery:</h4>
                                        <div className="grid grid-cols-4 gap-2">
                                            {service.images.slice(1, 5).map((imgUrl, i) => (
                                                <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200 group">
                                                    <Image
                                                        src={imgUrl}
                                                        alt={`${service.title} showcase ${i + 1}`}
                                                        fill
                                                        className="object-cover object-center group-hover:scale-110 transition-transform duration-300"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                <a
                                    href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(`Hi, I'm interested in ${service.title}.`)}`}
                                    className="btn-primary"
                                >
                                    Book This Service
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>
        </main>
    );
}
