import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Monitor,
    Users,
    BookOpen,
    ArrowRight,
    CheckCircle,
    Star,
    ClipboardList,
    GraduationCap,
} from "lucide-react";

const trainingModes = [
    {
        icon: Users,
        title: "Onsite Training",
        description:
            "Our flexibility allows us to deliver on-site and public training without compromising on value and quality.",
        href: "/training/onsite",
        color: "bg-brand-primary/10 text-brand-primary",
    },
    {
        icon: Monitor,
        title: "Online Training",
        description:
            "Online/virtual training is convenient because participants can easily complete activities from the comfort of their homes/offices.",
        href: "/training/online",
        color: "bg-brand-accent/10 text-brand-accent",
    },
    {
        icon: BookOpen,
        title: "eLearning",
        description:
            "eLearning allows you the flexibility to set your own learning pace and gives a better balance of work and studies.",
        href: "/training/elearning",
        color: "bg-brand-link/10 text-brand-link",
    },
];

const steps = [
    {
        number: "1",
        icon: ClipboardList,
        title: "Contact Us",
        description:
            "Our expert will engage with you to understand your needs and guide you through the onboarding process.",
    },
    {
        number: "2",
        icon: CheckCircle,
        title: "Choose Training Model",
        description:
            "Proceed to register with the preferred training model — Onsite, Online, or eLearning.",
    },
    {
        number: "3",
        icon: GraduationCap,
        title: "Ready for Training",
        description:
            "Our experts will equip you with quality training that suits your requirements.",
    },
];

const testimonials = [
    {
        name: "Ekaterina Konysheva",
        text: "I just wanted to say thank you for being an inspiration! Your words about planting a tree resonated deeply. I have taken the leap and registered for another Diploma at Zimbabwe Ezekiel Guti University. Your impact goes beyond the classroom.",
    },
    {
        name: "Brian Chihaka",
        text: "The training provided by FoodBev International Consulting was an eye-opener. The practical approach and expert guidance helped us improve our food safety management systems significantly.",
    },
    {
        name: "Dr Leshmee Ramdiya",
        text: "Excellent training programme. The instructors are knowledgeable and passionate about food safety. Would highly recommend to anyone in the food industry.",
    },
];

export default function HomePage() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-brand-accent via-brand-accent/95 to-brand-link">
                <div className="absolute inset-0 bg-[url('/images/grid.svg')] opacity-5" />
                <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
                    <div className="max-w-3xl">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-primary/20 px-4 py-1.5 text-sm font-medium text-brand-primary">
                            <Star className="h-4 w-4" />
                            Empowering & Inspiring Excellence
                        </div>
                        <h1 className="text-white">
                            Food Safety
                            <span className="block text-brand-primary">Training & Consulting</span>
                        </h1>
                        <p className="mt-6 max-w-xl text-lg text-white/80">
                            FoodBev International Consulting is a South African registered
                            company whose mission is to transform organizational and individual
                            performance through business consultancy, skills development, and
                            first-class innovative training.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link href="/courses">
                                <Button size="xl" className="font-semibold">
                                    Explore Courses
                                    <ArrowRight className="ml-1 h-5 w-5" />
                                </Button>
                            </Link>
                            <Link href="/about">
                                <Button
                                    size="xl"
                                    variant="outline"
                                    className="border-white/30 bg-white/10 font-semibold text-white hover:bg-white/20 hover:text-white"
                                >
                                    Learn More
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
                {/* Decorative bottom wave */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg
                        viewBox="0 0 1440 80"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full"
                    >
                        <path
                            d="M0 80V50C240 10 480 0 720 20C960 40 1200 60 1440 30V80H0Z"
                            fill="#F9FAFB"
                        />
                    </svg>
                </div>
            </section>

            {/* Purpose Section */}
            <section className="py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-foreground">What is our purpose?</h2>
                        <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                            To be the leading service provider and partner for innovative
                            sustainable solutions, skills development, training and business
                            consultancy in the food industry.
                        </p>
                    </div>

                    {/* Training Modes */}
                    <div className="mt-16 grid gap-8 md:grid-cols-3">
                        {trainingModes.map((mode) => (
                            <Card
                                key={mode.title}
                                className="group relative overflow-hidden border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
                            >
                                <CardHeader>
                                    <div
                                        className={`mb-2 inline-flex h-12 w-12 items-center justify-center rounded-xl ${mode.color}`}
                                    >
                                        <mode.icon className="h-6 w-6" />
                                    </div>
                                    <CardTitle className="text-xl">{mode.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-base leading-relaxed">
                                        {mode.description}
                                    </CardDescription>
                                    <Link
                                        href={mode.href}
                                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-accent transition-colors hover:text-brand-primary"
                                    >
                                        Explore
                                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </CardContent>
                                <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-brand-primary to-brand-accent opacity-0 transition-opacity group-hover:opacity-100" />
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Registration Steps */}
            <section className="bg-white py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-center text-foreground">Registration Made Easy</h2>
                    <div className="mt-12 grid gap-8 md:grid-cols-3">
                        {steps.map((step) => (
                            <div key={step.number} className="text-center">
                                <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center">
                                    <div className="absolute inset-0 rounded-full bg-brand-primary/20" />
                                    <span className="relative z-10 text-2xl font-bold text-brand-accent">
                                        {step.number}
                                    </span>
                                </div>
                                <h4 className="text-lg font-semibold text-foreground">
                                    {step.title}
                                </h4>
                                <p className="mt-2 text-muted-foreground">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Courses (placeholder — will fetch from Appwrite) */}
            <section className="py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-foreground">Featured Training Courses</h2>
                            <p className="mt-2 text-lg text-muted-foreground">
                                Empowering management and personnel with current knowledge.
                            </p>
                        </div>
                        <Link href="/courses">
                            <Button variant="outline">
                                View All Courses
                                <ArrowRight className="ml-1 h-4 w-4" />
                            </Button>
                        </Link>
                    </div>
                    <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {/* Placeholder course cards — will be replaced with dynamic data */}
                        {[
                            {
                                code: "FBFS30",
                                title: "WHO 5 Keys to Safer Food: Basic Food Safety & Personal Hygiene",
                                duration: "2 Days",
                                category: "Food Safety",
                            },
                            {
                                code: "FBFS05",
                                title: "Advanced HACCP Implementation Level 4",
                                duration: "4 Days",
                                category: "HACCP",
                            },
                            {
                                code: "FBFS02-07",
                                title:
                                    "FSSC 22000 Version 6 including Food Defense, Food Fraud & Food Safety Culture",
                                duration: "4 Days",
                                category: "FSSC 22000",
                            },
                        ].map((course) => (
                            <Card
                                key={course.code}
                                className="group transition-all hover:-translate-y-0.5 hover:shadow-lg"
                            >
                                <CardHeader>
                                    <div className="flex items-center gap-2">
                                        <span className="rounded-full bg-brand-primary/20 px-2.5 py-0.5 text-xs font-semibold text-brand-accent">
                                            {course.category}
                                        </span>
                                        <span className="text-xs text-muted-foreground">
                                            {course.code}
                                        </span>
                                    </div>
                                    <CardTitle className="text-lg leading-snug">
                                        {course.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">
                                            Duration: {course.duration}
                                        </span>
                                        <Link
                                            href={`/courses/${course.code.toLowerCase()}`}
                                            className="text-sm font-semibold text-brand-accent hover:text-brand-primary"
                                        >
                                            View Details →
                                        </Link>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="bg-brand-accent/5 py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-center text-foreground">
                        Hear From Our Learners
                    </h2>
                    <div className="mt-12 grid gap-8 md:grid-cols-3">
                        {testimonials.map((testimonial) => (
                            <Card key={testimonial.name} className="border-none shadow-md">
                                <CardContent className="pt-6">
                                    <div className="mb-4 flex gap-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className="h-4 w-4 fill-brand-primary text-brand-primary"
                                            />
                                        ))}
                                    </div>
                                    <p className="text-muted-foreground leading-relaxed">
                                        &ldquo;{testimonial.text}&rdquo;
                                    </p>
                                    <div className="mt-4 flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-accent text-sm font-bold text-white">
                                            {testimonial.name
                                                .split(" ")
                                                .map((n) => n[0])
                                                .join("")}
                                        </div>
                                        <span className="font-semibold text-foreground">
                                            {testimonial.name}
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-brand-accent py-16 lg:py-20">
                <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                    <h2 className="text-white">Ready to Elevate Your Skills?</h2>
                    <p className="mt-4 text-lg text-white/80">
                        Join hundreds of professionals who have transformed their careers
                        through our industry-leading food safety training programmes.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Link href="/training/online">
                            <Button
                                size="xl"
                                className="bg-brand-primary font-semibold text-black hover:brightness-110"
                            >
                                Register for Training
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button
                                size="xl"
                                variant="outline"
                                className="border-white/30 font-semibold text-white hover:bg-white/10 hover:text-white"
                            >
                                Contact Us
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
