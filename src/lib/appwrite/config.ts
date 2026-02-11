export const APPWRITE_CONFIG = {
    endpoint: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!,
    projectId: process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!,
    databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || "foodbev",

    // Collection IDs
    collections: {
        courses: process.env.NEXT_PUBLIC_APPWRITE_COURSES_COLLECTION || "courses",
        lessons: process.env.NEXT_PUBLIC_APPWRITE_LESSONS_COLLECTION || "lessons",
        blogPosts:
            process.env.NEXT_PUBLIC_APPWRITE_BLOG_COLLECTION || "blog_posts",
        pages: process.env.NEXT_PUBLIC_APPWRITE_PAGES_COLLECTION || "pages",
        enrollments:
            process.env.NEXT_PUBLIC_APPWRITE_ENROLLMENTS_COLLECTION || "enrollments",
        gallery: process.env.NEXT_PUBLIC_APPWRITE_GALLERY_COLLECTION || "gallery",
        documents:
            process.env.NEXT_PUBLIC_APPWRITE_DOCUMENTS_COLLECTION || "documents",
        quizAttempts:
            process.env.NEXT_PUBLIC_APPWRITE_QUIZ_COLLECTION || "quiz_attempts",
    },

    // Storage Bucket IDs
    buckets: {
        images: process.env.NEXT_PUBLIC_APPWRITE_IMAGES_BUCKET || "images",
        documents:
            process.env.NEXT_PUBLIC_APPWRITE_DOCUMENTS_BUCKET || "documents",
        courseResources:
            process.env.NEXT_PUBLIC_APPWRITE_RESOURCES_BUCKET || "course-resources",
        certificates:
            process.env.NEXT_PUBLIC_APPWRITE_CERTIFICATES_BUCKET || "certificates",
    },
} as const;
