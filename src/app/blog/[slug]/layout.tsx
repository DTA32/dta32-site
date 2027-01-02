import { ReactNode } from "react";
import { cached } from "@/lib/prerender";
import { fetchQuotes } from "@/modules/blog/api";
import Desk from "./desk/Desk";

/** A different one on each visit, since these pages are rendered per request. */
async function randomQuote() {
    // Decoration, so it can do without the API.
    const quotes = await fetchQuotes(cached).catch(() => []);
    return quotes[Math.floor(Math.random() * quotes.length)] ?? "maybe in another universe";
}

/** The post lies on a desk, also while it loads or when it can't be found. */
export default async function Layout({ children }: { children: ReactNode }) {
    return (
        <>
            <Desk note={await randomQuote()} />
            {children}
        </>
    );
}
