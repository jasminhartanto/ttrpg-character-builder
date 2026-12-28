import type { AttributeId, Stats } from "./attributes";
import { collectEffects, type DecisionEffectType, type Effect } from "./effects";

export const STARTING_SPARKS = 10;

export type Hub = {
    id: string,
    prerequisites: Prerequisite[]
};

export type Edge = {
    from: string,
    to: string
}

export type SkillNode = {
    id: string,
    hubId: string,
    positionX: number,
    positionY: number,
    effects: Effect[],
    gate?: "entry" | "exit",
    maxTimes?: number, // Default should be 1. Loops can use Infinity.
    cost?: number, // Default should be 1.
    requiresAllSparksSpent?: boolean // Default should be false, currently only after base hub
}

export type SkillTree = {
    hubs: Hub[],
    nodes: SkillNode[],
    edges: Edge[]
};

export type Prerequisite =
    | { type: "attributeValue", attribute: AttributeId, value: number };


// ----- NODE AND MAP FUNCTIONS ---------- 
export function nodeCost(node: SkillNode): number {
    return node.cost ?? 1;
}

export function timesChosen(node: SkillNode, chosenIds: string[]): number {
    return chosenIds.filter((x) => (x === node.id)).length;
}

export function nodeMaxTimes(node: SkillNode): number {
    return node.maxTimes ?? 1;
}

export function hasRepeatsLeft(node: SkillNode, chosenIds: string[]): boolean {
    return timesChosen(node, chosenIds) < nodeMaxTimes(node);
}

export function canAffordNode(node: SkillNode, remainingSparks: number): boolean {
    return nodeCost(node) <= remainingSparks;
}

export function canStartAdventure(remainingSparks: number): boolean {
    return remainingSparks === 0;
}

export function isReachable(node: SkillNode, chosenIds: string[], edges: Edge[]): boolean {
    const isEntryGate = node.gate === "entry";
    const reachableThroughEdge = edges.some(
        (e) => e.to === node.id && chosenIds.includes(e.from)
    );

    return isEntryGate || reachableThroughEdge;
}

export function meetsPrerequisite(prerequisite: Prerequisite, stats: Stats): boolean {
    switch (prerequisite.type) {
        case "attributeValue":
            return stats[prerequisite.attribute] >= prerequisite.value;
    }
}

export function meetsHubPrerequisites(hub: Hub, stats: Stats): boolean {
    return hub.prerequisites.every((p) => meetsPrerequisite(p, stats));
}

export function canChoose(
    node: SkillNode,
    chosenIds: string[],
    additionalSparks: number,
    tree: SkillTree,
    stats: Stats,
    activePhaseComplete: boolean
): boolean {
    const isEntryGate = node.gate === "entry";
    const hub = tree.hubs.find((h) => node.hubId === h.id);

    if (hub === undefined)
        throw new Error(`Cannot find hub with id: ${node.hubId}`);

    const chosenNodes = findNodes(chosenIds, tree.nodes);

    const remainingSparks = calculateRemainingSparks(tree.nodes, chosenIds, additionalSparks);

    return isReachable(node, chosenIds, tree.edges)
        && canAffordNode(node, remainingSparks)
        && hasRepeatsLeft(node, chosenIds)
        && (!isEntryGate || meetsHubPrerequisites(hub, stats))
        && (!node.requiresAllSparksSpent || canStartAdventure(remainingSparks))
        && activePhaseComplete
        && !isHubComplete(hub.id, chosenNodes);
}


export function isPhaseActive(chosenNodes: SkillNode[], phase: DecisionEffectType): boolean {
    const lastNode = chosenNodes.at(-1);
    return lastNode?.effects.some((e) => e.type === phase) ?? false;
}

export function isPhaseLocked(chosenNodes: SkillNode[], phase: DecisionEffectType): boolean {
    const wasChosen = collectEffects(chosenNodes).some((e) => e.type === phase);
    const isActive = isPhaseActive(chosenNodes, phase);
    return wasChosen && !isActive;
}

export function isActivePhaseComplete(
    chosenNodes: SkillNode[],
    phaseComplete: Record<DecisionEffectType, boolean>
): boolean {
    const phases = Object.keys(phaseComplete) as DecisionEffectType[];
    return phases.every((p) => !isPhaseActive(chosenNodes, p) || phaseComplete[p]);
}

export function isHubComplete(hubId: string, chosenNodes: SkillNode[]): boolean {
    return chosenNodes.some((n) => n.hubId === hubId && n.gate === "exit");
}

export function hasDecision(node: SkillNode | null, phase: DecisionEffectType): boolean {
    return node?.effects.some((e) => e.type === phase) ?? false;
}

export function allowsFlaws(node: SkillNode | null): boolean {
    return node?.effects.some((e) => e.type === "spendCp" && e.allowFlaws) ?? false;
}

// The path the player took: one edge from each chosen node to the next one, in the order of choosing.
// A repeated node counts only once (Set keeps the first occurrence).
export function playerPath(chosenIds: string[]): Edge[] {
    const visited = [...new Set(chosenIds)];
    return visited.slice(1).map((id, i) => ({ from: visited[i], to: id }));
}

// ----------- OTHER HELPERS --------------
export function findNodes(chosenNodeIds: string[], nodes: SkillNode[]): SkillNode[] {
    return chosenNodeIds.map((id) => {
        const found = nodes.find((n) => id === n.id);
        if (found === undefined)
            throw new Error(`Couldn't find node with id ${id}`);
        return found;
    })
}

// ----------- CHARACTER ----------------
export function characterLevel(chosenIds: string[], nodes: SkillNode[]): number {
    let level = 0;
    const exitNodes = nodes.filter((n) => n.gate === "exit");

    for (const node of exitNodes)
        if (chosenIds.includes(node.id))
            level += 1;

    return level;
}

export function calculateRemainingSparks(
    nodes: SkillNode[],
    chosenIds: string[],
    additionalSparks: number
): number {
    let spent = 0;

    for (const id of chosenIds) {
        const node = nodes.find((n) => id === n.id);
        if (node === undefined)
            throw new Error(`Unknown node id: ${id}`);

        spent += nodeCost(node);
    }

    return STARTING_SPARKS + additionalSparks - spent;
}

// ------------- TESTING --------------
export function validateTree(tree: SkillTree): void {
    for (const edge of tree.edges) {
        if (!tree.nodes.some((n) => n.id === edge.to) || !tree.nodes.some((n) => n.id === edge.from))
            throw new Error(`Error identifying edge from ${edge.from} to ${edge.to}`);
    }

    for (const node of tree.nodes) {
        if (!tree.hubs.some((h) => node.hubId === h.id))
            throw new Error(`There is no hub with ${node.hubId} identifyable to node ${node.id}.`);

        if (tree.nodes.filter((n) => (n.id === node.id)).length > 1)
            throw new Error(`Node ID ${node.id} in hub ${node.hubId} is not unique.`)
    }
}