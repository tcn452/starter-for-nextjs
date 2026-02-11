/**
 * FoodBev Platform — Seed Course Data
 *
 * Populates the courses collection with the existing FoodBev course catalog
 * scraped from the WordPress site.
 *
 * Usage:
 *   APPWRITE_API_KEY=your-key bun run scripts/seed-courses.ts
 */

import { Client, Databases, ID } from "node-appwrite";
import * as dotenv from "dotenv";
import { resolve } from "path";

dotenv.config({ path: resolve(__dirname, "../.env") });

const ENDPOINT =
    process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT ||
    "http://other-project-appwrite-bfc01b-102-208-228-186.traefik.me/v1";
const PROJECT_ID =
    process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || "698c8860003c3eb42548";
const API_KEY = process.env.APPWRITE_API_KEY;

if (!API_KEY) {
    console.error("❌ APPWRITE_API_KEY is required.");
    process.exit(1);
}

const DATABASE_ID = "foodbev";
const COURSES_COLLECTION = "courses";

const client = new Client()
    .setEndpoint(ENDPOINT)
    .setProject(PROJECT_ID)
    .setKey(API_KEY);

const databases = new Databases(client);

// --- Course Data (from existing FoodBev site) ---

interface SeedCourse {
    title: string;
    slug: string;
    code: string;
    category: string;
    shortDescription: string;
    duration: string;
    deliveryMode: string[];
    price: number;
    isFeatured: boolean;
    order: number;
}

const courses: SeedCourse[] = [
    // Food Safety
    {
        title: "WHO 5 Keys to Safer Food: Basic Food Safety & Personal Hygiene",
        slug: "who-5-keys-basic-food-safety-personal-hygiene",
        code: "FBFS30",
        category: "food-safety",
        shortDescription:
            "Understanding the five keys to safer food as defined by the World Health Organization (WHO). Ideal for food handlers and new employees.",
        duration: "2 Day(s)",
        deliveryMode: ["online", "onsite"],
        price: 1500,
        isFeatured: true,
        order: 1,
    },
    {
        title: "Food Safety Management System Internal Auditor Course Level 3",
        slug: "food-safety-management-system-internal-auditor-level-3",
        code: "FBFS03",
        category: "food-safety",
        shortDescription:
            "Train as an internal auditor for food safety management systems. Covers audit planning, execution, and reporting.",
        duration: "4 Day(s)",
        deliveryMode: ["online", "onsite"],
        price: 4500,
        isFeatured: false,
        order: 2,
    },
    {
        title: "Advanced Food Safety Management System Lead Auditor Level 4",
        slug: "advanced-food-safety-lead-auditor-level-4",
        code: "FBFS04",
        category: "food-safety",
        shortDescription:
            "Advanced lead auditor training for food safety management systems. Prerequisites: Internal Auditor Level 3.",
        duration: "5 Day(s)",
        deliveryMode: ["online", "onsite"],
        price: 6000,
        isFeatured: false,
        order: 3,
    },
    // HACCP
    {
        title: "HACCP Based Food Safety Management System Implementation Level 3",
        slug: "haccp-food-safety-implementation-level-3",
        code: "FBFS01",
        category: "haccp",
        shortDescription:
            "Comprehensive HACCP implementation course covering the 7 principles and 12 steps of HACCP. Industry-recognized certification.",
        duration: "4 Day(s)",
        deliveryMode: ["online", "onsite"],
        price: 4500,
        isFeatured: true,
        order: 1,
    },
    {
        title: "Advanced HACCP Implementation Level 4",
        slug: "advanced-haccp-implementation-level-4",
        code: "FBFS05",
        category: "haccp",
        shortDescription:
            "Advanced HACCP for experienced professionals. Deep dive into hazard analysis, critical control points, and validation strategies.",
        duration: "4 Day(s)",
        deliveryMode: ["online", "onsite"],
        price: 6000,
        isFeatured: true,
        order: 2,
    },
    // ISO 22000
    {
        title: "ISO 22000 Food Safety Management System Implementation",
        slug: "iso-22000-food-safety-implementation",
        code: "FBFS09",
        category: "iso-22000",
        shortDescription:
            "Master the ISO 22000 standard for food safety management systems. Learn to implement, maintain, and improve your FSMS.",
        duration: "4 Day(s)",
        deliveryMode: ["online", "onsite"],
        price: 5000,
        isFeatured: false,
        order: 1,
    },
    {
        title: "ISO 22000 Food Safety Management System Internal Auditing",
        slug: "iso-22000-internal-auditing",
        code: "FBFS10",
        category: "iso-22000",
        shortDescription:
            "Internal auditing skills specific to ISO 22000 food safety management systems.",
        duration: "4 Day(s)",
        deliveryMode: ["online", "onsite"],
        price: 5000,
        isFeatured: false,
        order: 2,
    },
    // FSSC 22000
    {
        title:
            "FSSC 22000 Version 6 including Food Defense (TACCP), Food Fraud (VACCP) and Food Safety Culture Practical Implementation",
        slug: "fssc-22000-v6-food-defense-fraud-culture",
        code: "FBFS02-07",
        category: "fssc",
        shortDescription:
            "Comprehensive FSSC 22000 Version 6 training covering food defense (TACCP), food fraud (VACCP), and food safety culture practical implementation.",
        duration: "4 Day(s)",
        deliveryMode: ["online", "onsite"],
        price: 5500,
        isFeatured: true,
        order: 1,
    },
    {
        title:
            "FSSC 22000 Version 6 Transition: Additional Requirements including Food Safety & Quality Culture Implementation",
        slug: "fssc-22000-v6-transition",
        code: "FBFS02-08",
        category: "fssc",
        shortDescription:
            "Transition training for FSSC 22000 Version 6 covering the new additional requirements including food safety and quality culture implementation.",
        duration: "2 Day(s)",
        deliveryMode: ["online", "onsite"],
        price: 3500,
        isFeatured: false,
        order: 2,
    },
    // Lab Management
    {
        title: "ISO 17025 Laboratory Quality Management System Implementation",
        slug: "iso-17025-laboratory-quality-management",
        code: "FBFS11",
        category: "lab-management",
        shortDescription:
            "Implement ISO 17025 in your testing and calibration laboratory. Covers competence, impartiality, and consistent operation.",
        duration: "4 Day(s)",
        deliveryMode: ["online", "onsite"],
        price: 5000,
        isFeatured: false,
        order: 1,
    },
    {
        title: "ISO 17025 Laboratory Quality Management System Internal Auditing",
        slug: "iso-17025-laboratory-internal-auditing",
        code: "FBFS12",
        category: "lab-management",
        shortDescription:
            "Internal auditing training specifically for ISO 17025 laboratory quality management systems.",
        duration: "4 Day(s)",
        deliveryMode: ["online", "onsite"],
        price: 5000,
        isFeatured: false,
        order: 2,
    },
    // Quality
    {
        title: "Effective Root Cause Analysis & Corrective Action of Non-Conformances for Food Manufacturing",
        slug: "root-cause-analysis-corrective-action-food",
        code: "FBFS20",
        category: "quality",
        shortDescription:
            "Master root cause analysis techniques and corrective action processes specific to food manufacturing non-conformances.",
        duration: "2 Day(s)",
        deliveryMode: ["online", "onsite"],
        price: 3000,
        isFeatured: false,
        order: 1,
    },
    {
        title: "Managing Allergens in Food and Beverage Manufacturing",
        slug: "managing-allergens-food-beverage",
        code: "FBFS21",
        category: "quality",
        shortDescription:
            "Comprehensive allergen management training for food and beverage manufacturing facilities covering labelling, cross-contamination prevention, and regulatory compliance.",
        duration: "2 Day(s)",
        deliveryMode: ["online", "onsite"],
        price: 3000,
        isFeatured: false,
        order: 2,
    },
    // GMP
    {
        title: "Good Manufacturing Practice (GMP) for Food Processing",
        slug: "gmp-food-processing",
        code: "FBFS25",
        category: "gmp",
        shortDescription:
            "Foundational GMP training for food processing environments. Covers hygiene, sanitation, pest control, and documentation.",
        duration: "2 Day(s)",
        deliveryMode: ["online", "onsite", "elearning"],
        price: 2000,
        isFeatured: false,
        order: 1,
    },
    // Hospitality
    {
        title: "Food Safety for the Hospitality Industry",
        slug: "food-safety-hospitality",
        code: "FBFS26",
        category: "hospitality",
        shortDescription:
            "Food safety training designed for hotels, restaurants, and catering operations. Covers food handling, storage, and service.",
        duration: "2 Day(s)",
        deliveryMode: ["online", "onsite"],
        price: 2500,
        isFeatured: false,
        order: 1,
    },
];

// --- Seed ---

async function seedCourses() {
    console.log("🌱 Seeding courses...\n");

    let created = 0;
    let skipped = 0;

    for (const course of courses) {
        try {
            await databases.createDocument(
                DATABASE_ID,
                COURSES_COLLECTION,
                ID.unique(),
                {
                    title: course.title,
                    slug: course.slug,
                    code: course.code,
                    category: course.category,
                    description: "",
                    shortDescription: course.shortDescription,
                    duration: course.duration,
                    deliveryMode: course.deliveryMode,
                    price: course.price,
                    currency: "ZAR",
                    syllabus: "",
                    overviewPdfId: "",
                    featuredImageId: "",
                    isPublished: true,
                    isFeatured: course.isFeatured,
                    order: course.order,
                }
            );
            console.log(`   ✅ ${course.code} — ${course.title}`);
            created++;
        } catch (err: any) {
            if (err?.code === 409) {
                console.log(`   ↳ Skipped (exists): ${course.code}`);
                skipped++;
            } else {
                console.error(`   ❌ Failed: ${course.code}`, err?.message);
            }
        }
    }

    console.log(`\n📊 Results: ${created} created, ${skipped} skipped`);
}

seedCourses().catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
});
