export interface DynamicPage {
    $id: string;
    $updatedAt: string;
    title: string;
    slug: string;
    content: string;
    metaDescription: string;
    isPublished: boolean;
    template: string;
    order: number;
    parentSlug: string | null;
    updatedBy: string;
}

export interface GalleryItem {
    $id: string;
    title: string;
    type: "image" | "video";
    fileId: string | null;
    videoUrl: string | null;
    caption: string;
    category: string;
    order: number;
}

export interface DocumentFile {
    $id: string;
    $createdAt: string;
    title: string;
    fileId: string;
    type: "policy" | "profile" | "accreditation" | "overview";
    isPublic: boolean;
}
