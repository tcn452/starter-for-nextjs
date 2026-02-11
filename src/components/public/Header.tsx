"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";

const navigation = [
    { name: "Home", href: "/" },
    {
        name: "About Us",
        href: "/about",
        children: [
            { name: "About Us", href: "/about" },
            { name: "Our Quality Policy", href: "/about/quality-policy" },
            { name: "Our CSI", href: "/about/our-csi" },
            { name: "Our Clients", href: "/about/our-clients" },
        ],
    },
    {
        name: "Training & Consultancy",
        href: "/courses",
        children: [
            { name: "All Courses", href: "/courses" },
            { name: "e-Learning", href: "/training/elearning" },
            { name: "Consultancy", href: "/about/consultancy" },
            {
                name: "Food Safety Management System Courses",
                href: "/courses?category=food-safety",
            },
            { name: "HACCP Courses", href: "/courses?category=haccp" },
            { name: "ISO 22000 Courses", href: "/courses?category=iso-22000" },
            { name: "FSSC 22000 Courses", href: "/courses?category=fssc" },
            {
                name: "Laboratory Management Courses",
                href: "/courses?category=lab-management",
            },
            {
                name: "Quality Management Courses",
                href: "/courses?category=quality",
            },
        ],
    },
    {
        name: "Registrations",
        href: "/training/online",
        children: [
            { name: "Online (Virtual) Training", href: "/training/online" },
            { name: "Onsite (Face-to-Face) Training", href: "/training/onsite" },
            { name: "eLearning Training", href: "/training/elearning" },
        ],
    },
    {
        name: "Gallery",
        href: "/gallery",
        children: [
            { name: "Videos", href: "/gallery?type=video" },
            { name: "Training in Pictures", href: "/gallery?type=image" },
        ],
    },
    { name: "Calendar", href: "/calendar" },
    { name: "Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
];

export function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
            {/* Top bar */}
            <div className="bg-brand-accent text-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
                    <div className="flex items-center gap-4">
                        <span>114 Graskop Road, Waterkloof Heights, South Africa</span>
                    </div>
                    <div className="hidden items-center gap-4 md:flex">
                        <a href="mailto:info@foodbevconsult.co.za" className="text-white/90 hover:text-white">
                            info@foodbevconsult.co.za
                        </a>
                        <a href="tel:+27125421192" className="text-white/90 hover:text-white">
                            +27 12 542 1192
                        </a>
                    </div>
                </div>
            </div>

            {/* Main nav */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex shrink-0 items-center">
                        <div className="flex items-center gap-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary font-bold text-black">
                                FB
                            </div>
                            <div className="hidden sm:block">
                                <span className="text-lg font-bold text-foreground">FoodBev</span>
                                <span className="block text-[10px] leading-tight text-muted-foreground">
                                    International Consulting
                                </span>
                            </div>
                        </div>
                    </Link>

                    {/* Desktop nav */}
                    <nav className="hidden items-center gap-1 lg:flex">
                        {navigation.map((item) => (
                            <div
                                key={item.name}
                                className="relative"
                                onMouseEnter={() =>
                                    item.children && setOpenDropdown(item.name)
                                }
                                onMouseLeave={() => setOpenDropdown(null)}
                            >
                                <Link
                                    href={item.href}
                                    className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent/10 hover:text-brand-accent"
                                >
                                    {item.name}
                                    {item.children && <ChevronDown className="h-3 w-3" />}
                                </Link>

                                {item.children && openDropdown === item.name && (
                                    <div className="absolute left-0 top-full z-50 mt-0 w-72 rounded-lg border bg-white p-2 shadow-lg">
                                        {item.children.map((child) => (
                                            <Link
                                                key={child.name}
                                                href={child.href}
                                                className="block rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-brand-primary/10 hover:text-brand-accent"
                                            >
                                                {child.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* CTA + Mobile */}
                    <div className="flex items-center gap-3">
                        <Link href="/dashboard/login" className="hidden md:block">
                            <Button variant="outline" size="sm">
                                Student Login
                            </Button>
                        </Link>
                        <Link href="/training/online" className="hidden md:block">
                            <Button size="sm">Register Now</Button>
                        </Link>
                        <button
                            className="lg:hidden"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="border-t lg:hidden">
                    <div className="mx-auto max-w-7xl space-y-1 px-4 pb-4 pt-2">
                        {navigation.map((item) => (
                            <div key={item.name}>
                                <Link
                                    href={item.href}
                                    className="block rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-brand-primary/10"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                                {item.children && (
                                    <div className="ml-4 space-y-1">
                                        {item.children.map((child) => (
                                            <Link
                                                key={child.name}
                                                href={child.href}
                                                className="block rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground"
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                {child.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        <div className="flex gap-2 pt-3">
                            <Link href="/dashboard/login" className="flex-1">
                                <Button variant="outline" size="sm" className="w-full">
                                    Student Login
                                </Button>
                            </Link>
                            <Link href="/training/online" className="flex-1">
                                <Button size="sm" className="w-full">
                                    Register
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
