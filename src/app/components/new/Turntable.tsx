import Image from "next/image";

type TurntableProps = {
    /** Album art URL. Without it the record is plain black vinyl. */
    art?: string;
    alt?: string;
    spinning?: boolean;
    className?: string;
};

/**
 * Album art as a picture disc on a turntable. The photo has the record cut out
 * (reflections kept as translucent white), so the disc sits underneath it.
 * Geometry lives in globals.css (.turntable-*).
 */
export default function Turntable({ art, alt = "", spinning = false, className = "" }: TurntableProps) {
    return (
        <div className={`turntable ${className}`}>
            <div className="turntable-tilt">
                <div className="turntable-disc">
                    {art ? (
                        <Image
                            src={art}
                            alt={alt}
                            width={512}
                            height={512}
                            className={`turntable-art ${spinning ? "animate-[spin_5s_linear_infinite]" : ""}`}
                            loading="lazy"
                            unoptimized
                        />
                    ) : null}
                    <div className="turntable-grooves" />
                </div>
            </div>
            <Image
                src="/turntable/turntable.webp"
                alt=""
                width={720}
                height={552}
                className="turntable-photo"
                unoptimized
                priority
            />
        </div>
    );
}
