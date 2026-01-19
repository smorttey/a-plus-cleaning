
import Link from "next/link";
import { CONTACT_INFO, NAV_LINKS } from "@/lib/data";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-zinc-900 text-zinc-300 py-12 border-t border-zinc-800">
            <div className="container-custom grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Brand Column */}
                <div className="md:col-span-1">
                    <h2 className="text-xl font-bold text-white mb-4">A+ Cleaning Services</h2>
                    <p className="text-sm leading-relaxed mb-6">
                        Professional cleaning solutions for homes and businesses in Accra. We make your space sparkle.
                    </p>
                    <div className="flex gap-4">
                        {/* Social placeholders */}
                        {Object.entries(CONTACT_INFO.socials).map(([platform, url]) => (
                            <a key={platform} href={url} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors capitalize">
                                {platform}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        {NAV_LINKS.map((link) => (
                            <li key={link.name}>
                                <Link href={link.href} className="hover:text-[var(--primary)] transition-colors text-sm">
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Services Links (Manual for now or from Data) */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Our Services</h3>
                    <ul className="space-y-2 text-sm">
                        <li>Post Construction Cleaning</li>
                        <li>Office & Commercial</li>
                        <li>Residential Cleaning</li>
                        <li>Fumigation</li>
                        <li>Home Organizing</li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
                    <address className="not-italic space-y-3 text-sm">
                        <p className="flex items-start gap-2">
                            <span>📍</span>
                            <span>{CONTACT_INFO.address}</span>
                        </p>
                        <p className="flex items-center gap-2">
                            <span>📞</span>
                            <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-white">{CONTACT_INFO.phoneDisplay}</a>
                        </p>
                        <p className="flex items-center gap-2">
                            <span>📧</span>
                            <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white">{CONTACT_INFO.email}</a>
                        </p>
                    </address>
                    <div className="mt-4 pt-4 border-t border-zinc-800">
                        <span className="block text-xs text-zinc-500">Hours: {CONTACT_INFO.workingHours}</span>
                    </div>
                </div>
            </div>

            <div className="container-custom mt-12 pt-8 border-t border-zinc-800 text-center text-xs text-zinc-500">
                <p>&copy; {currentYear} A+ Cleaning Services. All rights reserved.</p>
            </div>
        </footer>
    );
}
