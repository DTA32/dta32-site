import Movies from "@/modules/movies/Movies";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
    title: "Movies",
    description: "What I watched recently, with my reviews from Letterboxd.",
    path: "/movies",
});

export default function Page() {
    // The extra top padding clears the navbar, which floats over the page.
    return (
        <main>
            <Movies all className="pt-20 md:pt-[98px]" />
        </main>
    );
}
