
import Section from "@/components/ui/Section";
import { FAQS, CONTACT_INFO } from "@/lib/data";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "FAQ | A+ Cleaning Services",
    description: "Frequently asked questions about our cleaning services, pricing, and availability.",
};

export default function FAQPage() {
    return (
        <main>
            <section className="bg-zinc-900 text-white py-20">
                <div className="container-custom text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
                    <p className="text-xl text-zinc-300 max-w-2xl mx-auto">
                        Got questions? We have answers.
                    </p>
                </div>
            </section>

            <Section>
                <div className="max-w-3xl mx-auto space-y-4">
                    {FAQS.map((faq, index) => (
                        <details
                            key={index}
                            className="group bg-white rounded-xl shadow-sm border border-zinc-100 overflow-hidden [&_summary::-webkit-details-marker]:hidden"
                        >
                            <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-gray-900 font-medium hover:bg-zinc-50 transition-colors">
                                <span className="text-lg">{faq.question}</span>
                                <span className="shrink-0 rounded-full bg-white p-1.5 text-gray-900 sm:p-3 group-open:-rotate-180 transition-transform duration-300">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </span>
                            </summary>

                            <div className="p-6 pt-0 leading-relaxed text-gray-600">
                                {faq.answer}
                            </div>
                        </details>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <p className="text-gray-600 mb-4">Still have questions?</p>
                    <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} className="text-[var(--primary)] font-semibold hover:underline">
                        Chat with us on WhatsApp &rarr;
                    </a>
                </div>
            </Section>
        </main>
    );
}
