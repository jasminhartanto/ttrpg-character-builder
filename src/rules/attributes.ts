export const ATTRIBUTES = [
    { id: "body", code: "BOD" },
    { id: "dexterity", code: "DEX" },
    { id: "intellect", code: "INT" },
    { id: "instinct", code: "INS" },
    { id: "influence", code: "INF" }
] as const

export type AttributeId = (typeof ATTRIBUTES)[number]["id"];

export type Stats = Record<AttributeId, number>;

export const EMPTY_STATS: Stats = {
    body: 0,
    dexterity: 0,
    intellect: 0,
    instinct: 0,
    influence: 0
}

export function addStats(stats: Stats, modifiers: Stats): Stats {
    const result: Stats = { body: 0, dexterity: 0, intellect: 0, instinct: 0, influence: 0 };
    for (const attribute of ATTRIBUTES)
        result[attribute.id] = stats[attribute.id] + modifiers[attribute.id];
    return result;
}

export function formatBonus(value: number): string {
    if (value < 0)
        return `${value}`;

    return `+${value}`;
}