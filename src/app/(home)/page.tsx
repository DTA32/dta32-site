import HomeOverlay from "./HomeOverlay";
import Blog from "@/components/blog/Blog";
import Music from "@/components/music/Music";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/Footer";
import Heading, { Subsection } from "@/components/Heading";
import Suusss from "./Suusss";

export default function Page() {
    return (
        <div className="relative">
            <main>
                <div id="home" className="relative h-screen max-h-screen snap-center">
                    {/* The visible welcome is typed out letter by letter, so it can't be the heading. */}
                    <Heading className="sr-only">Welcome to DTA32&apos;s Personal Site</Heading>
                    <Suusss />
                    <HomeOverlay />
                </div>
                <Subsection>
                    <div id="blog" className="min-h-screen snap-center">
                        <Blog />
                    </div>
                    <div id="music" className="h-screen max-h-screen snap-center">
                        <Music />
                    </div>
                    <div id="contact" className="min-h-screen snap-center">
                        <Contact />
                    </div>
                </Subsection>
            </main>
            <Footer />
        </div>
    );
}
