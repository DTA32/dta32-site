import { ImageResponse } from "next/og";

export const alt = "DTA32";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Stars as [x, y, radius], echoing the home page hero.
const stars = [
    [90, 80, 4], [210, 190, 2], [330, 70, 3], [470, 150, 2], [610, 60, 4], [760, 130, 2], [900, 70, 3], [1040, 170, 4],
    [1130, 60, 2], [70, 320, 3], [180, 440, 4], [300, 560, 2], [440, 500, 3], [590, 570, 2], [720, 490, 4], [860, 560, 3],
    [980, 450, 2], [1110, 540, 4], [1140, 330, 3], [250, 300, 2], [950, 290, 3],
];

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#0d1117",
                    color: "white",
                }}
            >
                {stars.map(([x, y, r]) => (
                    <div
                        key={`${x}-${y}`}
                        style={{
                            position: "absolute",
                            left: x - r,
                            top: y - r,
                            width: r * 2,
                            height: r * 2,
                            borderRadius: r,
                            background: "rgba(255, 255, 255, 0.5)",
                        }}
                    />
                ))}
                <div style={{ fontSize: 144 }}>DTA32</div>
                <div style={{ fontSize: 36, opacity: 0.75 }}>dta32.my.id</div>
            </div>
        ),
        size,
    );
}
