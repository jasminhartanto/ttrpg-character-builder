import type { Edge, SkillNode } from "../rules/nodes";

type HubMapProps = {
    nodes: SkillNode[],
    edges: Edge[],
    chosenIds: string[],
    isChoosable: (node: SkillNode) => boolean,
    onNodeClick: (node: SkillNode) => void
};

export default function HubMap({ nodes, edges, chosenIds, isChoosable, onNodeClick } : HubMapProps) {
    return (
        <svg width={1150} height={720}>
            {edges.map((e) => {
                const startNode = nodes.find((n) => n.id === e.from);
                const endNode = nodes.find((n) => n.id === e.to); 

                if (startNode === undefined || endNode === undefined)
                    throw new Error(`One of these nodes is undefined: ${e.from}, ${e.to}`)

                return <line
                    key={`${e.from}-${e.to}`}
                    x1={startNode.positionX}
                    y1={startNode.positionY}
                    x2={endNode.positionX}
                    y2={endNode.positionY}
                    stroke="black"
                    />
            })}
            
            {nodes.map((n) => {
                let color = "grey";
                let strokeColor = "none";

                if (chosenIds.includes(n.id))
                {
                    color="gold";
                    if (isChoosable(n))
                        strokeColor="green";
                }
                else if (isChoosable(n))
                    color="green";
                

                return <circle
                key={n.id}
                onClick={() => onNodeClick(n)}
                cx={n.positionX}
                cy={n.positionY}
                r={10}
                fill={color}
                stroke={strokeColor}
                strokeWidth={2}
                />
            })}
        </svg>
    );
}