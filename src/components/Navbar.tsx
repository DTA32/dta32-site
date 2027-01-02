"use client";
import { config } from "@fortawesome/fontawesome-svg-core";
import { usePathname } from "next/navigation";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

// The root layout ships the CSS. Set here because the navbar is the client component on every page.
config.autoAddCss = false;

export default function Navbar() {
    const currentPath = usePathname();
    // The pages with a light background in light mode. The others are dark in both.
    const isLight: boolean = /^\/(blog|photos)(\/|$)/.test(currentPath);
    // A post moves over its desk, and the navbar stays still like the desk. Not on phones: see Performance in AGENTS.md.
    const isPost = /^\/blog\/(?!(tags|page)(\/|$))[^/]/.test(currentPath);

    return (
        <header
            className={`py-2 w-full ${
                isLight ? "bg-[#c3b091] bg-opacity-60 dark:bg-opacity-20" : "bg-gray-300 bg-opacity-10 text-white"
            } bg-clip-padding backdrop-filter backdrop-blur-sm flex justify-between  px-4 items-center absolute top-0 z-20 ${isPost ? "md:fixed" : ""}`}
        >
            <Link href="/" aria-label="DTA32 home">
                <span className="block select-none text-3xl text-center">DTA32</span>
            </Link>
            <ThemeToggle className={isLight ? "hover:bg-[#c3b091]/25" : "hover:bg-gray-300/25"} />
        </header>
    );
}
