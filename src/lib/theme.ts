/**
 * Sets the theme on <html>: the visitor's saved choice, or their device's setting without one.
 * Also runs as an inline script (see themeScript), so it can't use anything from outside itself.
 */
export function applyTheme() {
    let saved: string | null = null;
    try {
        saved = localStorage.getItem("theme");
    } catch {
        // Storage can be blocked. Follow the device then.
    }
    const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
}

/** Runs before the first paint, so the page never flashes in the wrong theme. */
export const themeScript = `(${applyTheme.toString()})()`;

/** Switches between light and dark, and remembers it. */
export function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
        localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
        // Not saved, but it still applies to this visit.
    }
}
