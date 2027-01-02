import HomeOverlay from "./HomeOverlay";
import Blog from "@/modules/blog/Blog";
import Music from "@/modules/music/Music";
import Contact from "@/modules/contact/Contact";
import Movies from "@/modules/movies/Movies";
import Photos from "@/modules/photos/Photos";
import Footer from "@/components/Footer";
import Heading, { Subsection } from "@/components/Heading";
import LazySection from "@/components/LazySection";
import ScrollDown from "./ScrollDown";
import SectionNav from "./SectionNav";
import Suusss from "./Suusss";

export default function Page() {
    return (
        <div className="relative">
            <SectionNav />
            <main>
                <div id="home" className="relative h-screen max-h-screen snap-center">
                    {/* The visible welcome is typed out letter by letter, so it can't be the heading. */}
                    <Heading className="sr-only">Welcome to DTA32&apos;s Personal Site</Heading>
                    <Suusss />
                    <HomeOverlay />
                    <ScrollDown to="blog" label="Go to the blog section" />
                </div>
                <Subsection>
                    <div id="blog" className="min-h-screen snap-center">
                        <Blog filterClientSide />
                    </div>
                    <LazySection id="music" className="min-h-screen snap-center">
                        <Music lazy />
                    </LazySection>
                    <LazySection id="photos" className="min-h-screen snap-center">
                        <Photos lazy />
                    </LazySection>
                    <LazySection id="movies" className="min-h-screen snap-center">
                        <Movies lazy />
                    </LazySection>
                    <LazySection id="contact" className="min-h-screen snap-center">
                        <Contact lazy />
                    </LazySection>
                </Subsection>
            </main>
            <Footer />
        </div>
    );
}
