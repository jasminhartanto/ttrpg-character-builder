// Title band of a wiki page. Every page gets its own constellation, calculated from its id,
// so a new page needs no extra data and always looks the same.

const WIDTH = 1000;
const HEIGHT = 200;
const STAR_COUNT = 6;

type Point = { x: number, y: number };

const DUST = Array.from({ length: 110 }, (_, i) => ({
    x: pseudoRandom(i) * WIDTH,
    y: pseudoRandom(i + 500) * HEIGHT,
    r: 0.4 + pseudoRandom(i + 900) * 1.2,
    opacity: 0.2 + pseudoRandom(i + 70) * 0.5
}));

export default function WikiHeader({ pageId, title }: { pageId: string, title: string }) {
    const stars = constellation(pageId);

    return (
        <header>
            <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
                <defs>
                    <radialGradient id="wiki-nebula"><stop className="nebula" stopOpacity={0.6} /><stop offset="1" className="nebula" stopOpacity={0} /></radialGradient>
                </defs>
                <ellipse cx={740} cy={100} rx={420} ry={170} fill="url(#wiki-nebula)" />
                {DUST.map((d, i) => <circle key={i} className="dust" cx={d.x} cy={d.y} r={d.r} opacity={d.opacity} />)}

                <path className="thread-dark" d={threadPath(stars, 9)} />
                <path className="thread-light" d={threadPath(stars, -9)} />
                {stars.map((s) => (
                    <polygon key={s.x} className="star" transform={`translate(${s.x} ${s.y})`}
                        points="0,-14 3,-3 14,0 3,3 0,14 -3,3 -14,0 -3,-3" />
                ))}
            </svg>
            <h1>{title}</h1>
        </header>
    );
}

// Stars from left to right, alternating between the upper and the lower half
function constellation(pageId: string): Point[] {
    const seed = [...pageId].reduce((sum, char, i) => sum + char.charCodeAt(0) * (i + 1), 0);
    const startsHigh = seed % 2;

    return Array.from({ length: STAR_COUNT }, (_, i) => ({
        x: 530 + i * 82 + pseudoRandom(seed + i) * 40,
        y: (i % 2 === startsHigh ? 30 : 105) + pseudoRandom(seed + i + 50) * 60
    }));
}

function threadPath(stars: Point[], bend: number): string {
    return stars.slice(1).map((to, i) => {
        const from = stars[i];
        const half = (to.x - from.x) / 2;
        return `M ${from.x} ${from.y} C ${from.x + half} ${from.y + bend}, ${to.x - half} ${to.y - bend}, ${to.x} ${to.y}`;
    }).join(" ");
}

function pseudoRandom(seed: number): number {
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
}
