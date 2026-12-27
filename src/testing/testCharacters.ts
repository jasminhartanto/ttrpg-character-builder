// Only for testing: ready-made characters, so you don't have to click through the builder.

import type { AttributeId, Stats } from "../rules/attributes";
import type { DomainId } from "../rules/domains";
import type { ProficiencyDraft, ProficiencyEntry } from "../rules/proficiencies";

// One field per state in App.tsx
export type TestCharacter = {
    originId: string,
    peopleId: string,
    boostChoices: AttributeId[],
    passiveId: string,
    activeId: string,
    stats: Stats,
    motivationId: string,
    motivationProficiencyDraft: ProficiencyDraft,
    proficiencyChoices: ProficiencyEntry[],
    domainId: DomainId | null,
    earnedSparks: number,
    chosenNodeIds: string[]
};

// The four required nodes are chosen and complete, 6 Sparks left. Next: weapon or Domain Spark.
export const REQUIRED_STEPS_CHARACTER: TestCharacter = {
    originId: "earthly",
    peopleId: "human",
    boostChoices: ["body", "dexterity"],
    passiveId: "tenacity",
    activeId: "luck",
    stats: { body: 2, dexterity: 1, intellect: 0, instinct: 1, influence: 0 }, // bought values: 5 AP
    motivationId: "hearthbound",
    motivationProficiencyDraft: {
        kind: "proficiency",
        attribute: "instinct",
        name: "Survival",
        reason: "Protects the family farm"
    },
    proficiencyChoices: [
        {
            id: "test-motivation",
            kind: "proficiency",
            attribute: "instinct",
            name: "Survival",
            reason: "Protects the family farm",
            source: { type: "motivation", motivationId: "hearthbound" }
        },
        {
            id: "test-cp-1",
            kind: "proficiency",
            attribute: "body",
            name: "Athletics",
            reason: "",
            source: { type: "cp", step: 4 }
        },
        {
            id: "test-cp-2",
            kind: "proficiency",
            attribute: "body",
            name: "Athletics",
            reason: "",
            source: { type: "cp", step: 4 }
        },
        {
            id: "test-cp-3",
            kind: "proficiency",
            attribute: "influence",
            name: "Lying",
            reason: "",
            source: { type: "cp", step: 4 }
        }
    ],
    domainId: null, // no Domain Spark yet
    earnedSparks: 0,
    chosenNodeIds: ["base_origin", "base_ap", "base_motivation", "base_cp"]
};

// All 10 Sparks are spent, only "start adventure" is left. Takes both the weapon and the magic path.
export const FULL_BASE_HUB_CHARACTER: TestCharacter = {
    ...REQUIRED_STEPS_CHARACTER,
    proficiencyChoices: [
        ...REQUIRED_STEPS_CHARACTER.proficiencyChoices,
        {
            id: "test-cp-4",
            kind: "proficiency",
            attribute: "intellect",
            name: "Cooking",
            reason: "",
            source: { type: "cp", step: 10 } // bought at base_increaseCp, the 10th node
        }
    ],
    domainId: "fire", // chosen at base_domainSpark
    chosenNodeIds: [
        ...REQUIRED_STEPS_CHARACTER.chosenNodeIds,
        "base_blunt",
        "base_parry",
        "base_domainSpark",
        "base_willpower",
        "base_increaseHp",
        "base_increaseCp"
    ]
};
