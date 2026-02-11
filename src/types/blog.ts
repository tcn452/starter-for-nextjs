export interface BlogPost {
    $id: string;
    $createdAt: string;
    $updatedAt: string;
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    featuredImageId: string | null;
    category: string;
    tags: string[];
    authorId: string;
    isPublished: boolean;
    publishedAt: string;
}
