import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Clock, Award, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold">Welcome Back!</h1>
                <p className="text-muted-foreground">
                    Continue your learning journey with FoodBev International Consulting.
                </p>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-3 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Enrolled Courses
                        </CardTitle>
                        <BookOpen className="h-5 w-5 text-brand-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">0</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Hours Learned
                        </CardTitle>
                        <Clock className="h-5 w-5 text-brand-accent" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">0</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Certificates
                        </CardTitle>
                        <Award className="h-5 w-5 text-emerald-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">0</div>
                    </CardContent>
                </Card>
            </div>

            {/* Empty state */}
            <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                    <BookOpen className="mb-4 h-12 w-12 text-muted-foreground/50" />
                    <CardTitle className="text-xl">No Courses Yet</CardTitle>
                    <CardDescription className="mt-2 text-center max-w-md">
                        You haven&apos;t enrolled in any courses yet. Browse our catalog to
                        find the perfect course for your professional development.
                    </CardDescription>
                    <Link href="/dashboard/courses" className="mt-6">
                        <Button>
                            Browse Courses
                            <ArrowRight className="ml-1 h-4 w-4" />
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    );
}
