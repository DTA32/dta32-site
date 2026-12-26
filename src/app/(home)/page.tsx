import HomeOverlay from "./HomeOverlay";
import Blog from "@/components/blog/Blog";
import Music from "@/components/music/Music";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/Footer";
import Suusss from "./Suusss";

export default function Page() {
    return (
        <div>
            <div id="home" className="h-screen max-h-screen snap-center">
                <Suusss />
                <HomeOverlay />
            </div>
            <div id="blog" className="min-h-screen snap-center">
                <Blog />
            </div>
            <div id="music" className="h-screen max-h-screen snap-center">
                <Music />
            </div>
            <div id="contact" className="min-h-screen snap-center relative">
                <Contact />
                <div className="absolute bottom-0 left-0 w-full h-8 text-white/50">
                    <Footer />
                </div>
            </div>
        </div>
    );
}
