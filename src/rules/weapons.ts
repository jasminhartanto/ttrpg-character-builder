import type { AttributeId } from "./attributes";

export type WeaponCategory = {
    id: string,
    attributes: AttributeId[],

};

export const WEAPON_CATEGORIES = [
    {
        id: "blunt",
        attributes: ["body"]
    },
    {
        id: "thrown",
        attributes: ["body", "dexterity"]
    },
    {
        id: "fast",
        attributes: ["dexterity"]
    },
    {
        id: "precise",
        attributes: ["dexterity"]
    },
    {
        id: "bows",
        attributes: ["dexterity"]
    }
] as const satisfies WeaponCategory[];

export type WeaponId = (typeof WEAPON_CATEGORIES)[number]["id"];