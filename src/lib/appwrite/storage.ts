import { APPWRITE_CONFIG } from "./config";
import { createAdminClient } from "./server";

/**
 * Get a file preview URL from Appwrite storage.
 */
export function getFilePreviewUrl(
    bucketId: string,
    fileId: string,
    options?: {
        width?: number;
        height?: number;
        quality?: number;
    }
): string {
    if (!fileId) return "";

    const params = new URLSearchParams();
    if (options?.width) params.set("width", String(options.width));
    if (options?.height) params.set("height", String(options.height));
    if (options?.quality) params.set("quality", String(options.quality));

    const qs = params.toString();
    return `${APPWRITE_CONFIG.endpoint}/storage/buckets/${bucketId}/files/${fileId}/preview?project=${APPWRITE_CONFIG.projectId}${qs ? `&${qs}` : ""}`;
}

/**
 * Get a file download URL from Appwrite storage.
 */
export function getFileDownloadUrl(
    bucketId: string,
    fileId: string
): string {
    if (!fileId) return "";
    return `${APPWRITE_CONFIG.endpoint}/storage/buckets/${bucketId}/files/${fileId}/download?project=${APPWRITE_CONFIG.projectId}`;
}

/**
 * Get file view URL (for rendering in browser).
 */
export function getFileViewUrl(
    bucketId: string,
    fileId: string
): string {
    if (!fileId) return "";
    return `${APPWRITE_CONFIG.endpoint}/storage/buckets/${bucketId}/files/${fileId}/view?project=${APPWRITE_CONFIG.projectId}`;
}

// ── Convenience helpers for each bucket ──

export function getImageUrl(
    fileId: string,
    options?: { width?: number; height?: number; quality?: number }
) {
    return getFilePreviewUrl(APPWRITE_CONFIG.buckets.images, fileId, options);
}

export function getDocumentDownloadUrl(fileId: string) {
    return getFileDownloadUrl(APPWRITE_CONFIG.buckets.documents, fileId);
}

export function getCourseResourceUrl(fileId: string) {
    return getFileDownloadUrl(APPWRITE_CONFIG.buckets.courseResources, fileId);
}

export function getCertificateUrl(fileId: string) {
    return getFileViewUrl(APPWRITE_CONFIG.buckets.certificates, fileId);
}

// ── Server-side file operations ──

export async function listFiles(bucketId: string) {
    const { storage } = await createAdminClient();
    return storage.listFiles(bucketId);
}

export async function deleteFile(bucketId: string, fileId: string) {
    const { storage } = await createAdminClient();
    return storage.deleteFile(bucketId, fileId);
}
