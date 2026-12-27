export const DIE_LADDER = [null, "d4", "d6", "d8", "d10", "d12"] as const;
export type Die = (typeof DIE_LADDER)[number];

export function dieForValue(value: number): Die {
 return DIE_LADDER[value];
}

export function formatDie(die: Die, sign: 1|-1) : string {
    if (die === null) {
        return "+0";
    }
    
    const prefix = sign === 1 ? "+" : "-";
    return `${prefix}${die}`;
}