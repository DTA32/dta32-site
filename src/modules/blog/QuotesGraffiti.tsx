import { cached } from "@/lib/prerender";
import { fetchQuotes } from "./api";
import QuotesGraffitiClient from "./QuotesGraffitiClient";

export default async function QuotesGraffiti() {
    // Decoration: without quotes the section is just plain.
    const quotes = await fetchQuotes(cached).catch(() => []);
    return <QuotesGraffitiClient quotes={quotes} />;
}
