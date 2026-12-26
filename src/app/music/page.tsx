import Music from "@/components/music/Music";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Music", "What I'm playing right now, and my top tracks this month.", "/music");

export default function Page() {
    // The extra top padding clears the navbar, which floats over the page.
    return (
        <main className="h-screen">
            <Music className="pt-20 md:pt-20 md:pb-6" />
        </main>
    );
}
