import type { ReactNode } from "react";
import { playerPath, timesChosen, type Edge, type SkillNode } from "../rules/nodes";
import { NODE_NAMES } from "./nodeNames";

type HubMapProps = {
    nodes: SkillNode[],
    edges: Edge[],
    chosenIds: string[],
    isChoosable: (node: SkillNode) => boolean,
    onNodeClick: (node: SkillNode) => void,
    onBackgroundClick: () => void,
    panelNode: SkillNode | null, // the star whose panel is open
    children: ReactNode // the panel itself
};

// Visible part of the map, in the same units as positionX / positionY
const VIEW = { x: -20, y: 0, width: 1190, height: 720 };

// Free area below the required chain, so an open panel never covers a star
const PANEL_TOP = 395;
const PANEL_MAX_LEFT = 135;

export default function HubMap({
    nodes,
    edges,
    chosenIds,
    isChoosable,
    onNodeClick,
    onBackgroundClick,
    panelNode,
    children
}: HubMapProps) {
    const path = playerPath(chosenIds);

    function findNode(id: string): SkillNode {
        const node = nodes.find((n) => n.id === id);
        if (node === undefined)
            throw new Error(`Unknown node id on the map: ${id}`);
        return node;
    }

    return (
        <div className="hub-map theme-night">
            <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`}>
                <Sky onClick={onBackgroundClick} />

                {/* System edges: what is possible */}
                {edges
                    .filter((e) => !path.some((p) => p.from === e.from && p.to === e.to))
                    .map((e) => (
                        <Thread
                            key={`${e.from}-${e.to}`}
                            from={findNode(e.from)}
                            to={findNode(e.to)}
                            reachable={chosenIds.includes(e.from) && !chosenIds.includes(e.to)}
                        />
                    ))}

                {/* Player edges: the path actually taken */}
                {path.map((p) => (
                    <GoldThread
                        key={`${p.from}-${p.to}`}
                        from={findNode(p.from)}
                        to={findNode(p.to)}
                    />
                ))}

                {nodes.map((n) => (
                    <Star
                        key={n.id}
                        node={n}
                        times={timesChosen(n, chosenIds)}
                        choosable={isChoosable(n)}
                        onClick={() => onNodeClick(n)}
                    />
                ))}
            </svg>

            {panelNode !== null &&
                <div className="map-panel" style={{
                    left: `${(Math.min(panelNode.positionX, PANEL_MAX_LEFT) - VIEW.x) / VIEW.width * 100}%`,
                    top: `${PANEL_TOP / VIEW.height * 100}%`
                }}>
                    {children}
                </div>}
        </div>
    );
}

// ---------- STAR ----------

type StarProps = {
    node: SkillNode,
    times: number,
    choosable: boolean,
    onClick: () => void
};

function Star({ node, times, choosable, onClick }: StarProps) {
    const chosen = times > 0;
    const name = NODE_NAMES[node.id] ?? node.id;
    const className = `star ${chosen ? "chosen" : ""} ${choosable ? "choosable" : ""}`;

    return (
        <g className={className}
            transform={`translate(${node.positionX} ${node.positionY})`}
            onClick={onClick}>
            <circle className="star-hit" r={26} />
            {chosen && <circle r={30} fill="url(#star-glow)" />}
            {choosable && <circle className="star-ring" r={chosen ? 20 : 13} />}
            {chosen
                ? <polygon className="star-core" points="0,-15 3.5,-3.5 15,0 3.5,3.5 0,15 -3.5,3.5 -15,0 -3.5,-3.5" />
                : <circle className="star-core" r={5} />}
            <text y={38}>{name}{times > 1 && ` ×${times}`}</text>
        </g>
    );
}

// ---------- THREADS (EDGES) ----------

function Thread({ from, to, reachable }: { from: SkillNode, to: SkillNode, reachable: boolean }) {
    return <path className={`thread ${reachable ? "reachable" : ""}`} d={curve(from, to, 0)} />;
}

function GoldThread({ from, to }: { from: SkillNode, to: SkillNode }) {
    return <>
        <path className="thread gold-dark" d={curve(from, to, 11)} />
        <path className="thread gold-light" d={curve(from, to, -11)} />
    </>;
}

// SVG path: M = start point, C = curve with two control points and the end point.
// bend pushes the control points apart, so two threads twist around each other.
function curve(from: SkillNode, to: SkillNode, bend: number): string {
    const { positionX: x1, positionY: y1 } = from;
    const { positionX: x2, positionY: y2 } = to;

    // Stars above each other: bow out to the right, around the stars in between
    if (x1 === x2) {
        const bow = Math.min(Math.abs(y2 - y1) * 0.3, 90);
        return `M ${x1} ${y1} C ${x1 + bow + bend} ${y1}, ${x2 + bow - bend} ${y2}, ${x2} ${y2}`;
    }

    const half = (x2 - x1) / 2;
    return `M ${x1} ${y1} C ${x1 + half} ${y1 + bend}, ${x2 - half} ${y2 - bend}, ${x2} ${y2}`;
}

// ---------- SKY (BACKGROUND) ----------

// Small background stars: calculated once, so they don't jump on every render
const DUST = Array.from({ length: 240 }, (_, i) => ({
    x: VIEW.x + pseudoRandom(i) * VIEW.width,
    y: VIEW.y + pseudoRandom(i + 1000) * VIEW.height,
    r: 0.4 + pseudoRandom(i + 2000) * 1.3,
    opacity: 0.2 + pseudoRandom(i + 3000) * 0.6
}));

function pseudoRandom(seed: number): number {
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
}

function Sky({ onClick }: { onClick: () => void }) {
    return (
        <>
            <defs>
                <radialGradient id="nebula-a"><stop className="nebula-a" stopOpacity={0.55} /><stop offset="1" className="nebula-a" stopOpacity={0} /></radialGradient>
                <radialGradient id="nebula-b"><stop className="nebula-b" stopOpacity={0.35} /><stop offset="1" className="nebula-b" stopOpacity={0} /></radialGradient>
                <radialGradient id="star-glow"><stop className="glow" stopOpacity={0.75} /><stop offset="1" className="glow" stopOpacity={0} /></radialGradient>
            </defs>

            <g onClick={onClick}>
                <rect x={VIEW.x} y={VIEW.y} width={VIEW.width} height={VIEW.height} className="sky" />
                <ellipse cx={730} cy={260} rx={430} ry={250} fill="url(#nebula-a)" />
                <ellipse cx={420} cy={520} rx={380} ry={200} fill="url(#nebula-b)" />
                {DUST.map((d, i) => <circle key={i} className="dust" cx={d.x} cy={d.y} r={d.r} opacity={d.opacity} />)}
            </g>
        </>
    );
}
