import HomeOverlay from "./_components/hero/HomeOverlay";
import Blog from "./_components/blog/Blog";
import Spotify from "./_components/music/Spotify";
import Contact from "./_components/contact/Contact";
import Footer from "./_components/Footer";
import Suusss from "./_components/hero/SuusssClient";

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
            <div id="spotify" className="h-screen max-h-screen snap-center">
                <Spotify />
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
