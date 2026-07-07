
import Hero from "@/components/Hero";
import Section from "@/components/ui/Section";
import { SERVICES, REVIEWS } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Services Preview */}
      <Section id="services">
        <div className="text-center mb-12">
          <h2 className="section-title">Our Professional Services</h2>
          <p className="section-subtitle">
            Comprehensive cleaning solutions tailored to your needs. From post-construction chaos to daily office maintenance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="group p-8 rounded-2xl bg-white border border-zinc-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="h-12 w-12 rounded-xl bg-blue-50 text-[var(--primary)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {/* Icons based on service ID */}
                {service.id === "post-construction" && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                )}
                {service.id === "office" && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5M9 12.75h1.5M9 18.75h1.5M13.5 6.75h1.5M13.5 12.75h1.5M13.5 18.75h1.5" /></svg>
                )}
                {service.id === "commercial" && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72l1.189-1.19A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" /></svg>
                )}
                {service.id === "fumigation" && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg> // Warning icon as placeholder for bio/pest
                )}
                {service.id === "residential" && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>
                )}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <Link href="/services" className="text-[var(--primary)] font-medium inline-flex items-center gap-1 hover:gap-2 transition-all">
                Learn more <span>&rarr;</span>
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center hidden md:block">
          <Link href="/services" className="btn-secondary">
            View All Services
          </Link>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section className="from-zinc-50 to-white bg-gradient-to-b" light={false}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-title">Why A+ Cleaning Services?</h2>
            <p className="section-subtitle lg:mx-0 mb-8">
              We don't just clean; we care. Since 2021, we've built a reputation for transforming spaces across Accra.
            </p>
            <ul className="space-y-4">
              {[
                "Trusted by businesses and homeowners.",
                "Professional, vetted, and trained team.",
                "Eco-friendly and effective cleaning solutions.",
                "Timely service and clear communication."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[var(--secondary)] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl bg-zinc-200">
            <Image
              src="/images/home/20230923_081352.webp"
              alt="A+ Cleaning Services team at work"
              fill
              className="object-cover object-center animate-fade-in"
            />
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section id="reviews">
        <div className="text-center mb-12">
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">Read verified reviews from our happy customers.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS.slice(0, 4).map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100">
              <div className="flex gap-1 mb-4 text-[var(--accent)]">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">"{review.text}"</p>
              <div className="font-semibold text-gray-900">- {review.author}</div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/reviews" className="text-[var(--primary)] font-medium hover:underline">
            Read more reviews &rarr;
          </Link>
        </div>
      </Section>

    </main>
  );
}
