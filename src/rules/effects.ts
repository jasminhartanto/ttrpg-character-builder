import type { WeaponId } from "./weapons";

export type DefenseId = "armorClass" | "evasion" | "mentalResistance";

// ----------- EFFECTS ----------
export type AmountEffect =
    | {
        type: "sparks",
        amount: number
    }
    | {
        type: "ap",
        amount: number
    }
    | {
        type: "cp",
        amount: number
    }
    | {
        type: "hp",
        amount: number
    }
    | {
        type: "wp",
        amount: number
    }

export type DecisionEffect =
    | { type: "chooseOrigin" }
    | { type: "chooseMotivation" }
    | { type: "spendAp" }
    | {
        type: "spendCp",
        allowFlaws: boolean
    }
    | { type: "chooseDomain" }

export type Effect =
    | {
        type: "defenseBonus",
        defense: DefenseId,
        amount: number
    }
    | {
        type: "defenseLevel",
        defense: DefenseId,
        amount: number 
    }
    | {
        type: "weaponLevel",
        weapon: WeaponId,
        amount: number
    }
    | AmountEffect | DecisionEffect;


// -------- TYPES ---------
export type AmountEffectType = AmountEffect["type"];
export type DecisionEffectType = DecisionEffect["type"];

// --------- HELPERS -------------
export type HasEffects = { effects?: Effect[] };

export function collectEffects(items: HasEffects[]): Effect[] {
    return items.flatMap((i) => i.effects ?? []);
}