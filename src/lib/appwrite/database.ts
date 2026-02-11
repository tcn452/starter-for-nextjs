import { APPWRITE_CONFIG } from "./config";
import { createAdminClient, createSessionClient } from "./server";
import { Query } from "node-appwrite";

// ── Courses ──────────────────────────────────────────────

export async function listCourses(filters?: {
    category?: string;
    published?: boolean;
    featured?: boolean;
    limit?: number;
    offset?: number;
}) {
    const { databases } = await createAdminClient();
    const queries: string[] = [];

    if (filters?.category) {
        queries.push(Query.equal("category", filters.category));
    }
    if (filters?.published !== undefined) {
        queries.push(Query.equal("isPublished", filters.published));
    }
    if (filters?.featured !== undefined) {
        queries.push(Query.equal("isFeatured", filters.featured));
    }
    queries.push(Query.orderAsc("order"));
    queries.push(Query.limit(filters?.limit ?? 100));
    if (filters?.offset) {
        queries.push(Query.offset(filters.offset));
    }

    return databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.courses,
        queries
    );
}

export async function getCourseBySlug(slug: string) {
    const { databases } = await createAdminClient();
    const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.courses,
        [Query.equal("slug", slug), Query.limit(1)]
    );
    return result.documents[0] ?? null;
}

export async function getCourseById(courseId: string) {
    const { databases } = await createAdminClient();
    return databases.getDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.courses,
        courseId
    );
}

// ── Lessons ──────────────────────────────────────────────

export async function listLessons(courseId: string) {
    const { databases } = await createAdminClient();
    return databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.lessons,
        [Query.equal("courseId", courseId), Query.orderAsc("order"), Query.limit(100)]
    );
}

export async function getLesson(lessonId: string) {
    const { databases } = await createAdminClient();
    return databases.getDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.lessons,
        lessonId
    );
}

// ── Blog Posts ────────────────────────────────────────────

export async function listBlogPosts(filters?: {
    published?: boolean;
    category?: string;
    limit?: number;
    offset?: number;
}) {
    const { databases } = await createAdminClient();
    const queries: string[] = [];

    if (filters?.published !== undefined) {
        queries.push(Query.equal("isPublished", filters.published));
    }
    if (filters?.category) {
        queries.push(Query.equal("category", filters.category));
    }
    queries.push(Query.orderDesc("$createdAt"));
    queries.push(Query.limit(filters?.limit ?? 25));
    if (filters?.offset) {
        queries.push(Query.offset(filters.offset));
    }

    return databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.blogPosts,
        queries
    );
}

export async function getBlogPostBySlug(slug: string) {
    const { databases } = await createAdminClient();
    const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.blogPosts,
        [Query.equal("slug", slug), Query.limit(1)]
    );
    return result.documents[0] ?? null;
}

// ── Pages ────────────────────────────────────────────────

export async function getPageBySlug(slug: string) {
    const { databases } = await createAdminClient();
    const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.pages,
        [
            Query.equal("slug", slug),
            Query.equal("isPublished", true),
            Query.limit(1),
        ]
    );
    return result.documents[0] ?? null;
}

export async function listPages() {
    const { databases } = await createAdminClient();
    return databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.pages,
        [Query.equal("isPublished", true), Query.orderAsc("order"), Query.limit(100)]
    );
}

// ── Enrollments ──────────────────────────────────────────

export async function listEnrollments(
    studentId: string,
    session: string
) {
    const { databases } = await createSessionClient(session);
    return databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.enrollments,
        [Query.equal("studentId", studentId), Query.orderDesc("$createdAt")]
    );
}

export async function getEnrollment(
    studentId: string,
    courseId: string,
    session: string
) {
    const { databases } = await createSessionClient(session);
    const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.enrollments,
        [
            Query.equal("studentId", studentId),
            Query.equal("courseId", courseId),
            Query.limit(1),
        ]
    );
    return result.documents[0] ?? null;
}

// ── Gallery ──────────────────────────────────────────────

export async function listGalleryItems(filters?: {
    type?: string;
    category?: string;
}) {
    const { databases } = await createAdminClient();
    const queries: string[] = [];

    if (filters?.type) {
        queries.push(Query.equal("type", filters.type));
    }
    if (filters?.category) {
        queries.push(Query.equal("category", filters.category));
    }
    queries.push(Query.orderAsc("order"));
    queries.push(Query.limit(100));

    return databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.gallery,
        queries
    );
}

// ── Documents ────────────────────────────────────────────

export async function listDocumentFiles(filters?: {
    type?: string;
    isPublic?: boolean;
}) {
    const { databases } = await createAdminClient();
    const queries: string[] = [];

    if (filters?.type) {
        queries.push(Query.equal("type", filters.type));
    }
    if (filters?.isPublic !== undefined) {
        queries.push(Query.equal("isPublic", filters.isPublic));
    }
    queries.push(Query.orderDesc("$createdAt"));
    queries.push(Query.limit(100));

    return databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.documents,
        queries
    );
}
