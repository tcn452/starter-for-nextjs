/**
 * FoodBev Platform — Appwrite Setup Script
 *
 * Creates the database, collections with attributes/indexes,
 * and storage buckets for the FoodBev platform.
 *
 * Usage:
 *   APPWRITE_API_KEY=your-key bun run scripts/setup-appwrite.ts
 *
 * Or set APPWRITE_API_KEY in your .env file first, then:
 *   bun run scripts/setup-appwrite.ts
 */

import {
    Client,
    Databases,
    Storage,
    ID,
    Permission,
    Role,
} from "node-appwrite";
import * as dotenv from "dotenv";
import { resolve } from "path";

// Load .env from project root
dotenv.config({ path: resolve(__dirname, "../.env") });

const ENDPOINT =
    process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT ||
    "http://other-project-appwrite-bfc01b-102-208-228-186.traefik.me/v1";
const PROJECT_ID =
    process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || "698c8860003c3eb42548";
const API_KEY = process.env.APPWRITE_API_KEY;

if (!API_KEY) {
    console.error(
        "❌ APPWRITE_API_KEY is required. Set it in .env or pass as env var."
    );
    process.exit(1);
}

const DATABASE_ID = "foodbev";

// --- Initialize Appwrite ---
const client = new Client()
    .setEndpoint(ENDPOINT)
    .setProject(PROJECT_ID)
    .setKey(API_KEY);

const databases = new Databases(client);
const storage = new Storage(client);

// --- Helpers ---
function sleep(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function retryOnConflict<T>(fn: () => Promise<T>): Promise<T | null> {
    try {
        return await fn();
    } catch (err: any) {
        if (err?.code === 409) {
            console.log("   ↳ Already exists, skipping");
            return null;
        }
        throw err;
    }
}

// --- Create Database ---
async function createDatabase() {
    console.log("\n📦 Creating database...");
    await retryOnConflict(() =>
        databases.create(DATABASE_ID, "FoodBev Platform")
    );
    console.log("   ✅ Database 'foodbev' ready");
}

// --- Create Collections ---

async function createCoursesCollection() {
    const id = "courses";
    console.log(`\n📋 Creating collection: ${id}`);

    await retryOnConflict(() =>
        databases.createCollection(DATABASE_ID, id, "Courses", [
            Permission.read(Role.any()),
            Permission.create(Role.team("admin")),
            Permission.update(Role.team("admin")),
            Permission.delete(Role.team("admin")),
        ])
    );

    // Attributes
    const attrs = [
        () => databases.createStringAttribute(DATABASE_ID, id, "title", 256, true),
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "slug", 256, true),
        () => databases.createStringAttribute(DATABASE_ID, id, "code", 32, true),
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "category", 64, true),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "description",
                65535,
                false,
                ""
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "shortDescription",
                512,
                false,
                ""
            ),
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "duration", 64, false, ""),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "deliveryMode",
                32,
                false,
                undefined,
                true
            ),
        () => databases.createFloatAttribute(DATABASE_ID, id, "price", false, 0),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "currency",
                8,
                false,
                "ZAR"
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "syllabus",
                65535,
                false,
                ""
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "overviewPdfId",
                64,
                false,
                ""
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "featuredImageId",
                64,
                false,
                ""
            ),
        () =>
            databases.createBooleanAttribute(
                DATABASE_ID,
                id,
                "isPublished",
                false,
                true
            ),
        () =>
            databases.createBooleanAttribute(
                DATABASE_ID,
                id,
                "isFeatured",
                false,
                false
            ),
        () =>
            databases.createIntegerAttribute(
                DATABASE_ID,
                id,
                "order",
                false,
                0
            ),
    ];

    for (const attr of attrs) {
        await retryOnConflict(attr);
        await sleep(500);
    }

    // Wait for attributes to be ready
    await sleep(2000);

    // Indexes
    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "slug_idx", "unique", ["slug"])
    );
    await sleep(500);
    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "category_idx", "key", ["category"])
    );
    await sleep(500);
    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "published_idx", "key", [
            "isPublished",
        ])
    );

    console.log("   ✅ courses collection ready");
}

async function createLessonsCollection() {
    const id = "lessons";
    console.log(`\n📋 Creating collection: ${id}`);

    await retryOnConflict(() =>
        databases.createCollection(DATABASE_ID, id, "Lessons", [
            Permission.read(Role.any()),
            Permission.create(Role.team("admin")),
            Permission.update(Role.team("admin")),
            Permission.delete(Role.team("admin")),
        ])
    );

    const attrs = [
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "courseId", 64, true),
        () => databases.createStringAttribute(DATABASE_ID, id, "title", 256, true),
        () =>
            databases.createIntegerAttribute(DATABASE_ID, id, "order", true),
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "type", 32, true),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "content",
                65535,
                false,
                ""
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "videoUrl",
                512,
                false,
                ""
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "resourceFileIds",
                64,
                false,
                undefined,
                true
            ),
        () =>
            databases.createIntegerAttribute(
                DATABASE_ID,
                id,
                "durationMinutes",
                false,
                0
            ),
        () =>
            databases.createBooleanAttribute(
                DATABASE_ID,
                id,
                "isPreview",
                false,
                false
            ),
    ];

    for (const attr of attrs) {
        await retryOnConflict(attr);
        await sleep(500);
    }

    await sleep(2000);

    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "courseId_idx", "key", ["courseId"])
    );
    await sleep(500);
    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "course_order_idx", "key", [
            "courseId",
            "order",
        ])
    );

    console.log("   ✅ lessons collection ready");
}

async function createBlogPostsCollection() {
    const id = "blog_posts";
    console.log(`\n📋 Creating collection: ${id}`);

    await retryOnConflict(() =>
        databases.createCollection(DATABASE_ID, id, "Blog Posts", [
            Permission.read(Role.any()),
            Permission.create(Role.team("admin")),
            Permission.update(Role.team("admin")),
            Permission.delete(Role.team("admin")),
        ])
    );

    const attrs = [
        () => databases.createStringAttribute(DATABASE_ID, id, "title", 256, true),
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "slug", 256, true),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "content",
                65535,
                true
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "excerpt",
                512,
                false,
                ""
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "featuredImageId",
                64,
                false,
                ""
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "category",
                64,
                false,
                ""
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "tags",
                64,
                false,
                undefined,
                true
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "authorId",
                64,
                false,
                ""
            ),
        () =>
            databases.createBooleanAttribute(
                DATABASE_ID,
                id,
                "isPublished",
                false,
                false
            ),
        () =>
            databases.createDatetimeAttribute(
                DATABASE_ID,
                id,
                "publishedAt",
                false
            ),
    ];

    for (const attr of attrs) {
        await retryOnConflict(attr);
        await sleep(500);
    }

    await sleep(2000);

    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "slug_idx", "unique", ["slug"])
    );
    await sleep(500);
    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "published_idx", "key", [
            "isPublished",
        ])
    );

    console.log("   ✅ blog_posts collection ready");
}

async function createPagesCollection() {
    const id = "pages";
    console.log(`\n📋 Creating collection: ${id}`);

    await retryOnConflict(() =>
        databases.createCollection(DATABASE_ID, id, "Pages", [
            Permission.read(Role.any()),
            Permission.create(Role.team("admin")),
            Permission.update(Role.team("admin")),
            Permission.delete(Role.team("admin")),
        ])
    );

    const attrs = [
        () => databases.createStringAttribute(DATABASE_ID, id, "title", 256, true),
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "slug", 256, true),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "content",
                65535,
                true
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "metaDescription",
                512,
                false,
                ""
            ),
        () =>
            databases.createBooleanAttribute(
                DATABASE_ID,
                id,
                "isPublished",
                false,
                true
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "template",
                64,
                false,
                "default"
            ),
        () =>
            databases.createIntegerAttribute(
                DATABASE_ID,
                id,
                "order",
                false,
                0
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "parentSlug",
                256,
                false,
                ""
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "updatedBy",
                64,
                false,
                ""
            ),
    ];

    for (const attr of attrs) {
        await retryOnConflict(attr);
        await sleep(500);
    }

    await sleep(2000);

    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "slug_idx", "unique", ["slug"])
    );
    await sleep(500);
    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "published_idx", "key", [
            "isPublished",
        ])
    );

    console.log("   ✅ pages collection ready");
}

async function createEnrollmentsCollection() {
    const id = "enrollments";
    console.log(`\n📋 Creating collection: ${id}`);

    await retryOnConflict(() =>
        databases.createCollection(DATABASE_ID, id, "Enrollments", [
            Permission.read(Role.users()),
            Permission.create(Role.users()),
            Permission.update(Role.team("admin")),
            Permission.delete(Role.team("admin")),
        ])
    );

    const attrs = [
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "studentId", 64, true),
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "courseId", 64, true),
        () =>
            databases.createDatetimeAttribute(
                DATABASE_ID,
                id,
                "enrolledAt",
                true
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "status",
                32,
                false,
                "active"
            ),
        () =>
            databases.createFloatAttribute(DATABASE_ID, id, "progress", false, 0),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "completedLessons",
                64,
                false,
                undefined,
                true
            ),
        () =>
            databases.createDatetimeAttribute(
                DATABASE_ID,
                id,
                "lastAccessedAt",
                false
            ),
        () =>
            databases.createBooleanAttribute(
                DATABASE_ID,
                id,
                "certificateIssued",
                false,
                false
            ),
    ];

    for (const attr of attrs) {
        await retryOnConflict(attr);
        await sleep(500);
    }

    await sleep(2000);

    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "studentId_idx", "key", [
            "studentId",
        ])
    );
    await sleep(500);
    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "courseId_idx", "key", ["courseId"])
    );
    await sleep(500);
    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "student_course_idx", "unique", [
            "studentId",
            "courseId",
        ])
    );

    console.log("   ✅ enrollments collection ready");
}

async function createGalleryCollection() {
    const id = "gallery";
    console.log(`\n📋 Creating collection: ${id}`);

    await retryOnConflict(() =>
        databases.createCollection(DATABASE_ID, id, "Gallery", [
            Permission.read(Role.any()),
            Permission.create(Role.team("admin")),
            Permission.update(Role.team("admin")),
            Permission.delete(Role.team("admin")),
        ])
    );

    const attrs = [
        () => databases.createStringAttribute(DATABASE_ID, id, "title", 256, true),
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "type", 32, true),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "fileId",
                64,
                false,
                ""
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "videoUrl",
                512,
                false,
                ""
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "caption",
                512,
                false,
                ""
            ),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "category",
                64,
                false,
                ""
            ),
        () =>
            databases.createIntegerAttribute(
                DATABASE_ID,
                id,
                "order",
                false,
                0
            ),
    ];

    for (const attr of attrs) {
        await retryOnConflict(attr);
        await sleep(500);
    }

    await sleep(2000);

    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "type_idx", "key", ["type"])
    );
    await sleep(500);
    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "category_idx", "key", ["category"])
    );

    console.log("   ✅ gallery collection ready");
}

async function createDocumentsCollection() {
    const id = "documents";
    console.log(`\n📋 Creating collection: ${id}`);

    await retryOnConflict(() =>
        databases.createCollection(DATABASE_ID, id, "Documents", [
            Permission.read(Role.any()),
            Permission.create(Role.team("admin")),
            Permission.update(Role.team("admin")),
            Permission.delete(Role.team("admin")),
        ])
    );

    const attrs = [
        () => databases.createStringAttribute(DATABASE_ID, id, "title", 256, true),
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "fileId", 64, true),
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "type", 64, true),
        () =>
            databases.createBooleanAttribute(
                DATABASE_ID,
                id,
                "isPublic",
                false,
                false
            ),
    ];

    for (const attr of attrs) {
        await retryOnConflict(attr);
        await sleep(500);
    }

    await sleep(2000);

    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "type_idx", "key", ["type"])
    );

    console.log("   ✅ documents collection ready");
}

async function createQuizAttemptsCollection() {
    const id = "quiz_attempts";
    console.log(`\n📋 Creating collection: ${id}`);

    await retryOnConflict(() =>
        databases.createCollection(DATABASE_ID, id, "Quiz Attempts", [
            Permission.read(Role.users()),
            Permission.create(Role.users()),
            Permission.update(Role.team("admin")),
            Permission.delete(Role.team("admin")),
        ])
    );

    const attrs = [
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "studentId", 64, true),
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "lessonId", 64, true),
        () =>
            databases.createStringAttribute(DATABASE_ID, id, "courseId", 64, true),
        () =>
            databases.createStringAttribute(
                DATABASE_ID,
                id,
                "answers",
                65535,
                true
            ),
        () => databases.createFloatAttribute(DATABASE_ID, id, "score", true),
        () =>
            databases.createBooleanAttribute(DATABASE_ID, id, "passed", true),
        () =>
            databases.createDatetimeAttribute(
                DATABASE_ID,
                id,
                "attemptedAt",
                true
            ),
    ];

    for (const attr of attrs) {
        await retryOnConflict(attr);
        await sleep(500);
    }

    await sleep(2000);

    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "studentId_idx", "key", [
            "studentId",
        ])
    );
    await sleep(500);
    await retryOnConflict(() =>
        databases.createIndex(DATABASE_ID, id, "courseId_idx", "key", ["courseId"])
    );

    console.log("   ✅ quiz_attempts collection ready");
}

// --- Storage Buckets ---

async function createStorageBuckets() {
    console.log("\n🗄️  Creating storage buckets...");

    const buckets = [
        {
            id: "images",
            name: "Images",
            maxFileSize: 10 * 1024 * 1024, // 10MB
            allowedExtensions: ["jpg", "jpeg", "png", "webp", "svg", "gif"],
        },
        {
            id: "documents",
            name: "Documents",
            maxFileSize: 50 * 1024 * 1024, // 50MB
            allowedExtensions: ["pdf", "doc", "docx"],
        },
        {
            id: "course-resources",
            name: "Course Resources",
            maxFileSize: 100 * 1024 * 1024, // 100MB
            allowedExtensions: ["pdf", "pptx", "xlsx", "zip", "doc", "docx"],
        },
        {
            id: "certificates",
            name: "Certificates",
            maxFileSize: 5 * 1024 * 1024, // 5MB
            allowedExtensions: ["pdf"],
        },
    ];

    for (const bucket of buckets) {
        await retryOnConflict(() =>
            storage.createBucket(
                bucket.id,
                bucket.name,
                [
                    Permission.read(Role.any()),
                    Permission.create(Role.team("admin")),
                    Permission.update(Role.team("admin")),
                    Permission.delete(Role.team("admin")),
                ],
                false, // fileSecurity
                true,  // enabled
                bucket.maxFileSize,
                bucket.allowedExtensions
            )
        );
        console.log(`   ✅ Bucket '${bucket.id}' ready`);
        await sleep(500);
    }
}

// --- Main ---

async function main() {
    console.log("🚀 FoodBev Appwrite Setup");
    console.log(`   Endpoint: ${ENDPOINT}`);
    console.log(`   Project:  ${PROJECT_ID}`);

    try {
        await createDatabase();
        await createCoursesCollection();
        await createLessonsCollection();
        await createBlogPostsCollection();
        await createPagesCollection();
        await createEnrollmentsCollection();
        await createGalleryCollection();
        await createDocumentsCollection();
        await createQuizAttemptsCollection();
        await createStorageBuckets();

        console.log("\n🎉 All done! Appwrite is fully set up.");
        console.log(
            "\nNext: Run 'bun run scripts/seed-courses.ts' to populate with course data."
        );
    } catch (err) {
        console.error("\n❌ Setup failed:", err);
        process.exit(1);
    }
}

main();
