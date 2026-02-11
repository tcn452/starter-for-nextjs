import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const quickLinks = [
    { name: "About Us", href: "/about" },
    { name: "Training", href: "/courses" },
    { name: "Consultancy", href: "/about/consultancy" },
    { name: "Cleaning Service", href: "/cleaning-service" },
    { name: "Hospitality & Restaurants", href: "/hospitality" },
    { name: "Contact Us", href: "/contact" },
];

const services = [
    { name: "Food Safety Training", href: "/courses?category=food-safety" },
    { name: "Laboratory Training", href: "/courses?category=lab-management" },
    { name: "Food Safety Consulting", href: "/about/consultancy" },
    { name: "Hygiene Auditing", href: "/courses?category=quality" },
];

const usefulLinks = [
    { name: "Our Quality Policy", href: "/about/quality-policy" },
    { name: "FAQs", href: "/faqs" },
    { name: "Calendar", href: "/calendar" },
    { name: "Our Company Profile", href: "/documents/company-profile" },
    { name: "Accreditations", href: "/documents/accreditations" },
];

const socials = [
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/kotsa-katsande-39a920107/",
        icon: (
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
    {
        name: "Facebook",
        href: "https://www.facebook.com/Foodbevinternationalconsulting/",
        icon: (
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
        ),
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/FoodbevConsulting/",
        icon: (
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641 0 12.017 0z" />
            </svg>
        ),
    },
];

export function Footer() {
    return (
        <footer className="bg-brand-accent text-white">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {/* Contact Info */}
                    <div>
                        <div className="mb-4 flex items-center gap-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary font-bold text-black">
                                FB
                            </div>
                            <div>
                                <span className="font-bold">FoodBev</span>
                                <span className="block text-[10px] leading-tight text-white/70">
                                    International Consulting
                                </span>
                            </div>
                        </div>
                        <div className="space-y-2 text-sm text-white/80">
                            <p>114 Graskop Road, Waterkloof Heights, South Africa.</p>
                            <p>
                                <a href="tel:+27637718291" className="hover:text-brand-primary text-white/80">
                                    +27 63 771 8291
                                </a>
                            </p>
                            <p>
                                <a href="tel:+27828371753" className="hover:text-brand-primary text-white/80">
                                    +27 82 837 1753
                                </a>
                            </p>
                            <p>
                                <a
                                    href="mailto:info@foodbevconsult.co.za"
                                    className="hover:text-brand-primary text-white/80"
                                >
                                    info@foodbevconsult.co.za
                                </a>
                            </p>
                        </div>
                        <Link
                            href="/contact"
                            className="mt-4 inline-block rounded-md bg-brand-primary px-4 py-2 text-sm font-semibold text-black transition-colors hover:brightness-110"
                        >
                            Request Services
                        </Link>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="mb-4 text-base font-semibold">Quick Links</h4>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/80 transition-colors hover:text-brand-primary"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="mb-4 text-base font-semibold">Services</h4>
                        <ul className="space-y-2">
                            {services.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/80 transition-colors hover:text-brand-primary"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Useful Links */}
                    <div>
                        <h4 className="mb-4 text-base font-semibold">Useful Links</h4>
                        <ul className="space-y-2">
                            {usefulLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/80 transition-colors hover:text-brand-primary"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <Separator className="my-8 bg-white/20" />

                {/* Bottom */}
                <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-semibold">Follow Us</span>
                        {socials.map((social) => (
                            <a
                                key={social.name}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white/70 transition-colors hover:text-brand-primary"
                                aria-label={social.name}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                    <p className="text-sm text-white/60">
                        © {new Date().getFullYear()} FoodBev International Consulting — All
                        rights reserved
                    </p>
                </div>
            </div>
        </footer>
    );
}
