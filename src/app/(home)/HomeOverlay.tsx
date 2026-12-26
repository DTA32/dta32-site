"use client";
import Typewriter from "typewriter-effect";

export default function HomeOverlay() {
    return (
        <div
            aria-hidden
            className="absolute inset-0 flex flex-col justify-center items-center text-white z-10 text-xl w-full h-full p-4 text-center"
        >
            <Typewriter
                options={{
                    strings: [
                        "Welcome to DTA32's Personal Site!",
                        "new version and still under construction",
                        "DTA32 was not the Impostor. ∞ Impostor remain.",
                    ],
                    autoStart: true,
                    loop: true,
                }}
            />
        </div>
    );
}
