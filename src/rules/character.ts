import { EMPTY_STATS, type AttributeId, type Stats } from "./attributes";
import type { DomainId } from "./domains";
import { EMPTY_PROFICIENCY_DRAFT, type ProficiencyDraft, type ProficiencyEntry } from "./proficiencies";

export type Character = {
    id: string,
    name: string,
    stats: Stats,
    originId: string | null,
    peopleId: string | null,
    boostChoices: (AttributeId | null)[],
    originPassiveId: string | null,
    originActiveId: string | null,
    motivationId: string | null,
    motivationProficiencyDraft: ProficiencyDraft,
    proficiencyChoices: ProficiencyEntry[],
    earnedSparks: number,
    chosenNodeIds: string[],
    domainId: DomainId | null
};

export const EMPTY_CHARACTER: Omit<Character, "id"> = {
    name: "",
    stats: EMPTY_STATS,
    originId: null,
    peopleId: null,
    boostChoices: [],
    originPassiveId: null,
    originActiveId: null,
    motivationId: null,
    motivationProficiencyDraft: { ...EMPTY_PROFICIENCY_DRAFT, kind: "proficiency" },
    proficiencyChoices: [],
    earnedSparks: 0,
    chosenNodeIds: [],
    domainId: null
};

export function createCharacter(): Character {
    return { ...EMPTY_CHARACTER, id: crypto.randomUUID() };
}