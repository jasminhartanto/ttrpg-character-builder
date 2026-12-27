import type { AttributeId, Stats } from "./attributes";
import { dieForValue, type Die } from "./dice";
import type { AmountEffectType, DefenseId, Effect } from "./effects";
import type { WeaponId } from "./weapons";

export type CastingAttributeId = Extract<AttributeId, "intellect" | "instinct" | "influence">;

export const BASE_HP = 10;
export const BASE_WP = 4;
export const BASE_DEFENSE = 12;

// ------- EFFECTS GENERAL ------

export function sumEffects(effects: Effect[], type: AmountEffectType): number {
    let total = 0;
    for (const effect of effects) {
        if (effect.type === type) {
            total += effect.amount;
        }
    }

    return total;
}

export function grantedSparks(effects: Effect[]): number {
    return sumEffects(effects, "sparks");
}

export function grantedAp(effects: Effect[]): number {
    return sumEffects(effects, "ap");
}

export function grantedCp(effects: Effect[]): number {
    return sumEffects(effects, "cp");
}

export function additionalSparks(chosenEffects: Effect[], earnedSparks: number) {
    return grantedSparks(chosenEffects) + earnedSparks;
}

// ------ HIT POINTS (HP) ------
export function maxHp(effects: Effect[]) : number {
    return BASE_HP + sumEffects(effects, "hp");
}

// ------ WILLPOWER (WP) ------
export function maxWp(effects: Effect[]) : number {
    return BASE_WP + sumEffects(effects, "wp");
}

// -------- DEFENSE -----------

export function armorClass(stats: Stats, effects: Effect[]): number {
    return BASE_DEFENSE + stats.body + defenseBonus(effects, "armorClass");
}

export function evasionValue(stats: Stats, effects: Effect[]): number {
    return BASE_DEFENSE + stats.dexterity + defenseBonus(effects, "evasion");
}

export function mentalResistance(stats: Stats, effects: Effect[], chosen: CastingAttributeId | null = null): number {
    return BASE_DEFENSE + stats[effectiveCastingAttribute(stats, chosen)] + defenseBonus(effects, "mentalResistance");
}

export function defenseBonus(effects: Effect[], defense: DefenseId): number {
    let total = 0;
    for (const effect of effects)
        if (effect.type === "defenseBonus" && effect.defense === defense)
            total += effect.amount;

    return total;
}

export function defenseLevel(effects: Effect[], defenseId: DefenseId) : number {
    let total = 0;
    for (const effect of effects)
        if (effect.type === "defenseLevel" && effect.defense === defenseId)
            total += effect.amount;

    return total;
}

export function defenseDie(effects: Effect[], defenseId: DefenseId) : Die {
    return dieForValue(defenseLevel(effects, defenseId));

}

// ------ INVENTORY --------

export function inventorySlots(stats: Stats): number {
    return 3 + stats.body;
}

// ------- MAGIC -----------

export function effectiveCastingAttribute(stats: Stats, chosen: CastingAttributeId | null = null): CastingAttributeId {
    if (chosen !== null)
        return chosen;

    let best: CastingAttributeId = "instinct";
    if (stats.intellect > stats[best])
        best = "intellect";
    if (stats.influence > stats[best])
        best = "influence";

    return best;
}

export function magicItemSlots(stats: Stats, chosen: CastingAttributeId | null = null): number {
    return 2 + stats[effectiveCastingAttribute(stats, chosen)];
}

// --------- WEAPONS ---------

export function weaponLevel(effects: Effect[], weaponId: WeaponId) : number {
    let total = 0;
    for (const effect of effects)
        if (effect.type === "weaponLevel" && effect.weapon === weaponId)
            total += effect.amount;

    return total;
}

export function weaponDie(effects: Effect[], weaponId: WeaponId) {
    return dieForValue(weaponLevel(effects, weaponId)) ?? "d2";
}