export type CourseCategory =
    | "food-safety"
    | "haccp"
    | "iso-22000"
    | "fssc"
    | "lab-management"
    | "quality"
    | "hospitality"
    | "gmp"
    | "food-integrity";

export type DeliveryMode = "online" | "onsite" | "elearning";

export interface Course {
    $id: string;
    $createdAt: string;
    $updatedAt: string;
    title: string;
    slug: string;
    code: string;
    category: CourseCategory;
    description: string;
    shortDescription: string;
    duration: string;
    deliveryMode: DeliveryMode[];
    price: number;
    currency: string;
    syllabus: string;
    overviewPdfId: string | null;
    featuredImageId: string | null;
    isPublished: boolean;
    isFeatured: boolean;
    order: number;
}

export type LessonType = "video" | "text" | "quiz" | "resource";

export interface Lesson {
    $id: string;
    courseId: string;
    title: string;
    order: number;
    type: LessonType;
    content: string;
    videoUrl: string | null;
    resourceFileIds: string[];
    durationMinutes: number;
    isPreview: boolean;
}
