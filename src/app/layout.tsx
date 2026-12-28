import { Toaster } from "@/components/ui/toaster";
// Before globals.css, so Tailwind classes win over Font Awesome's.
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import { siteURL } from "@/lib/site";
import { themeScript } from "@/lib/theme";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
    metadataBase: new URL(siteURL),
    title: { default: "DTA32", template: "%s | DTA32" },
    description: "DTA32 Personal Website v2",
    authors: [{ name: "DTA32" }],
    openGraph: {
        title: "DTA32",
        description: "DTA32 Personal Website v2",
        type: "website",
        url: siteURL,
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        // The theme script adds a class before React starts, so the two don't match.
        <html lang="en" className="scroll-smooth" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body className={jakarta.className}>
                <Navbar />
                {children}
                <Toaster />
            </body>
        </html>
    );
}
