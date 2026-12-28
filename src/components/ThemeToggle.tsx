"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { applyTheme, toggleTheme } from "@/lib/theme";

export default function ThemeToggle({ className }: { className?: string }) {
    // Keep up with the device's setting, and with a choice made in another tab.
    useEffect(() => {
        const device = window.matchMedia("(prefers-color-scheme: dark)");
        device.addEventListener("change", applyTheme);
        window.addEventListener("storage", applyTheme);
        return () => {
            device.removeEventListener("change", applyTheme);
            window.removeEventListener("storage", applyTheme);
        };
    }, []);

    return (
        <button
            type="button"
            aria-label="Switch between light and dark theme"
            onClick={toggleTheme}
            className={cn("w-10 h-10 flex justify-center items-center rounded-lg", className)}
        >
            {/* CSS picks the icon: the server doesn't know the theme. */}
            <FontAwesomeIcon icon={faSun} className="dark:hidden" />
            <FontAwesomeIcon icon={faMoon} className="hidden dark:block" />
        </button>
    );
}
