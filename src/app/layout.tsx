import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const montserrat = Montserrat({
    subsets: ["latin"],
    variable: "--font-montserrat",
    weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
    title: {
        default: "FoodBev International Consulting",
        template: "%s | FoodBev International Consulting",
    },
    description:
        "Transform organizational and individual performance through business consultancy, skills development, and first-class innovative training in the food industry.",
    keywords: [
        "food safety",
        "HACCP",
        "ISO 22000",
        "FSSC 22000",
        "food industry training",
        "consulting",
        "South Africa",
    ],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${montserrat.variable} font-sans antialiased`}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="light"
                    enableSystem
                    disableTransitionOnChange
                >
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
