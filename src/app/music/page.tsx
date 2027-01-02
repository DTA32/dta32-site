import Music from "@/modules/music/Music";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
    title: "Music",
    description: "What I'm playing right now, my vinyls, and my top tracks this month.",
    path: "/music",
});

export default function Page() {
    // The extra top padding clears the navbar, which floats over the page.
    return (
        <main>
            <Music className="pt-20 pb-12 md:py-24" />
        </main>
    );
}
