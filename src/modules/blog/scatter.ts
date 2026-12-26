export type Size = { width: number; height: number };
export type Rect = Size & { x: number; y: number };
/** Center point and angle in degrees. */
export type Placement = { x: number; y: number; angle: number };

type Point = [number, number];

const MAX_ANGLE = 30;
const ATTEMPTS = 300;
const OBSTACLE_GAP = 12;
const ITEM_GAP = 4;

/**
 * A random spot and tilt for each item, inside `area` and clear of the obstacles and each other.
 * Null when there's no room. The same input always gives the same result.
 */
export function scatter(items: (Size & { seed: string })[], area: Rect, obstacles: Rect[]): (Placement | null)[] {
    const taken = obstacles.map(({ x, y, width, height }) =>
        corners({ x: x + width / 2, y: y + height / 2, angle: 0 }, { width, height }, OBSTACLE_GAP),
    );
    return items.map(({ seed, ...size }) => {
        const random = seeded(seed);
        for (let i = 0; i < ATTEMPTS; i++) {
            const spot = {
                x: area.x + random() * area.width,
                y: area.y + random() * area.height,
                angle: (random() * 2 - 1) * MAX_ANGLE,
            };
            const box = corners(spot, size, ITEM_GAP);
            if (box.every((point) => contains(area, point)) && !taken.some((other) => overlap(box, other))) {
                taken.push(box);
                return spot;
            }
        }
        return null;
    });
}

function seeded(seed: string) {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
    return () => {
        h = Math.imul(h ^ (h >>> 15), 2246822507);
        h = Math.imul(h ^ (h >>> 13), 3266489909);
        h ^= h >>> 16;
        return (h >>> 0) / 4294967296;
    };
}

function corners({ x, y, angle }: Placement, { width, height }: Size, gap: number): Point[] {
    const cos = Math.cos((angle * Math.PI) / 180);
    const sin = Math.sin((angle * Math.PI) / 180);
    const w = width / 2 + gap;
    const h = height / 2 + gap;
    return [[-w, -h], [w, -h], [w, h], [-w, h]].map(([dx, dy]) => [x + dx * cos - dy * sin, y + dx * sin + dy * cos]);
}

function contains(area: Rect, [x, y]: Point) {
    return x >= area.x && x <= area.x + area.width && y >= area.y && y <= area.y + area.height;
}

/** Two rectangles are apart if, seen along the direction of one of their sides, there's a gap between them. */
function overlap(a: Point[], b: Point[]) {
    return [a, b].every((box) =>
        [0, 1].every((side) => {
            const axis = [box[side + 1][0] - box[side][0], box[side + 1][1] - box[side][1]];
            const range = (points: Point[]) => points.map(([x, y]) => x * axis[0] + y * axis[1]);
            const [rangeA, rangeB] = [range(a), range(b)];
            return Math.max(...rangeA) > Math.min(...rangeB) && Math.max(...rangeB) > Math.min(...rangeA);
        }),
    );
}
