export interface UserProfile {
    $id: string;
    name: string;
    email: string;
    phone: string;
    labels: string[];
    status: boolean;
    registration: string;
    emailVerification: boolean;
}

export type UserRole = "admin" | "editor" | "student";

export interface Enrollment {
    $id: string;
    studentId: string;
    courseId: string;
    enrolledAt: string;
    status: "active" | "completed" | "suspended";
    progress: number;
    completedLessons: string[];
    lastAccessedAt: string;
    certificateIssued: boolean;
}

export interface QuizAttempt {
    $id: string;
    studentId: string;
    lessonId: string;
    courseId: string;
    answers: string;
    score: number;
    passed: boolean;
    attemptedAt: string;
}
