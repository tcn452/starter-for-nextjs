import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { BookOpen, FileText, Users, GraduationCap, Image, Upload } from "lucide-react";

const stats = [
    { title: "Total Courses", value: "32", icon: BookOpen, color: "text-brand-primary" },
    { title: "Blog Posts", value: "12", icon: FileText, color: "text-brand-accent" },
    { title: "Students", value: "156", icon: GraduationCap, color: "text-emerald-600" },
    { title: "Admin Users", value: "3", icon: Users, color: "text-blue-600" },
    { title: "Gallery Items", value: "48", icon: Image, color: "text-orange-500" },
    { title: "Documents", value: "15", icon: Upload, color: "text-pink-600" },
];

export default function AdminDashboard() {
    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-muted-foreground">
                    Welcome to the FoodBev Admin Panel. Manage your content from here.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className={`h-5 w-5 ${stat.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground mt-1">
                                Managed via Appwrite
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
