import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// Its own file: importing from the package root would put all brand icons in the first load.
import { faSpotify } from "@fortawesome/free-brands-svg-icons/faSpotify";
import { ReactNode } from "react";
import Heading from "@/components/Heading";

type NowPlayingFrameProps = {
    /** Green profile icon when something is playing, grey otherwise. */
    active?: boolean;
    /** Tooltip on the card title. */
    title?: string;
    children: ReactNode;
};

/** The parts of the card that look the same while loading, playing, offline and failed. */
export default function NowPlayingFrame({ active = false, title, children }: NowPlayingFrameProps) {
    return (
        <>
            <div>
                <a
                    title="Click to go to my profile"
                    aria-label="My Spotify profile"
                    target="_blank"
                    href="https://open.spotify.com/user/t56tgotgnyyhud9rkhvbabz7a"
                >
                    <FontAwesomeIcon
                        icon={faSpotify}
                        className={`text-6xl ${active ? "text-green-500" : "text-slate-500"} `}
                    />
                </a>
            </div>
            <div className="flex flex-col justify-center w-full max-w-3xl flex-1 self-center items-center">
                <section
                    aria-labelledby="now-playing-heading"
                    className="flex flex-col gap-6 justify-center p-8 rounded-xl bg-gray-800/90 dark:bg-card/90 md:bg-gray-500/50 md:dark:bg-card/70 text-zinc-200 md:backdrop-blur-md w-fit"
                >
                    <Heading id="now-playing-heading" title={title} className="text-2xl text-center">
                        Now Playing
                    </Heading>
                    <div className="flex flex-col md:flex-row justify-center md:items-center gap-8">{children}</div>
                </section>
            </div>
        </>
    );
}
