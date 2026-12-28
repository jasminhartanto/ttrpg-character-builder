// Only for testing: ready-made characters, so you don't have to click through the builder.
import type { Character } from "../rules/character";

// The four required nodes are chosen and complete, 6 Sparks left. Next: weapon or Domain Spark.
export const REQUIRED_STEPS_CHARACTER: Character = {
    id: "test-required",
    name: "RequiredStepsCharacter",
    originId: "earthly",
    peopleId: "human",
    boostChoices: ["body", "dexterity"],
    originPassiveId: "tenacity",
    originActiveId: "luck",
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
export const FULL_BASE_HUB_CHARACTER: Character = {
    ...REQUIRED_STEPS_CHARACTER,
    id: "test-full",
    name: "FullBaseHubCharacter",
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
