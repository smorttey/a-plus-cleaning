
import Section from "@/components/ui/Section";
import { REVIEWS, CONTACT_INFO } from "@/lib/data";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Reviews | A+ Cleaning Services",
    description: "Read what our clients say about our professional cleaning services.",
};

export default function ReviewsPage() {
    return (
        <main>
            <section className="bg-zinc-900 text-white py-20">
                <div className="container-custom text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Client Reviews</h1>
                    <p className="text-xl text-zinc-300 max-w-2xl mx-auto">
                        See what our happy customers have to say about our work.
                    </p>
                </div>
            </section>

            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {REVIEWS.map((review) => (
                        <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 flex flex-col">
                            <div className="flex gap-1 mb-4 text-[var(--accent)]">
                                {[...Array(review.rating)].map((_, i) => (
                                    <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                                    </svg>
                                ))}
                            </div>
                            <p className="text-gray-600 mb-6 italic flex-grow">"{review.text}"</p>
                            <div className="pt-6 border-t border-zinc-50">
                                <div className="font-bold text-gray-900">{review.author}</div>
                                <div className="text-xs text-zinc-400 uppercase tracking-wide mt-1">Via {review.platform}</div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center bg-blue-50 p-12 rounded-3xl">
                    <h2 className="text-2xl font-bold mb-4">Have you worked with us?</h2>
                    <p className="text-gray-600 mb-8 max-w-xl mx-auto">
                        We'd love to hear your feedback! Please leave us a review or send us a message on WhatsApp.
                    </p>
                    <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} className="btn-primary">
                        Send Feedback
                    </a>
                </div>
            </Section>
        </main>
    );
}
