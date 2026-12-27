import type { AttributeId, Stats } from "./attributes";
import { ATTRIBUTES } from "./attributes";
import type { Ability } from "./abilities";

const ANY: AttributeId[] = ATTRIBUTES.map((a) => a.id);

export type Origin = {
    id: string;
    boosts: AttributeId[][];
    peoples: string[];
    abilities: Ability[];
}

export const ORIGINS: Origin[] = [
    {
        id: "earthly",
        boosts: [ANY, ANY],
        peoples: ["human", "dwarf", "halfling", "orc"],
        abilities: []
    },
    {
        id: "fey",
        boosts: [["dexterity", "influence"], ANY],
        peoples: ["elf", "gnome", "fairy", "satyr"],
        abilities: []
    },
    {
        id: "bestial",
        boosts: [["body", "dexterity"], ANY],
        peoples: ["tabaxi", "loxodon", "harengon", "lizardfolk", "faun", "aarakocra"],
        abilities: []
    },
    {
        id: "planar",
        boosts: [["intellect", "influence"], ANY],
        peoples: ["tiefling", "aasimar", "genasi", "dragonborn"],
        abilities: []
    },
    {
        id: "undead", boosts: [["body", "instinct"], ANY],
        peoples: ["skeleton", "vampire", "revenant", "ghost", "zombie"],
        abilities: []
    }
];

export function calculateBoosts(boostchoices: (AttributeId | null)[]): Stats {
    const boosts: Stats = { body: 0, dexterity: 0, intellect: 0, instinct: 0, influence: 0 };
    for (const choice of boostchoices) {
        if (choice === null)
            continue;

        boosts[choice] += 1;
    }

    return boosts;
}

export function isOriginComplete(
    originId: string | null,
    peopleId: string | null,
    boostChoices: (AttributeId | null)[],
    passiveId: string | null,
    activeId: string | null
): boolean {
    return originId !== null
        && peopleId !== null
        && boostChoices.every((choice) => choice !== null)
        && passiveId !== null
        && activeId !== null;
}