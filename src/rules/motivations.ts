import type { AttributeId } from "./attributes";
import type { Ability } from "./abilities";
import { ABILITIES } from "./abilities";
import { isProficiencyDraftComplete, type ProficiencyDraft } from "./proficiencies";

export type Motivation = {
    id: string;
    description: string;
    examples: ProficiencyExample[];
};

export type ProficiencyExample = {
    id: string;
    attributes: AttributeId[];
};

export const MOTIVATIONS: Motivation[] = [
    {
        id: "hearthbound",
        description: "You are driven by protecting your home, family or loved ones.",
        examples: [
            {
                id: "survival",
                attributes: ["intellect", "instinct"]
            },
            {
                id: "perception_one_sense",
                attributes: ["instinct"]
            },
            {
                id: "deception",
                attributes: ["influence"]
            },
            {
                id: "charm",
                attributes: ["influence"]
            },
            {
                id: "fitness",
                attributes: ["body"]
            }
        ]
    },
    {
        id: "oathbound",
        description: "You are driven by an oath to an institution or entity.",
        examples: [
            {
                id: "religion",
                attributes: ["intellect", "instinct"]
            },
            {
                id: "lore",
                attributes: ["instinct"]
            },
            {
                id: "history",
                attributes: ["intellect"]
            },
            {
                id: "endurance",
                attributes: ["body"]
            },
            {
                id: "occultism",
                attributes: ["intellect", "instinct"]
            }
        ]
    },
    {
        id: "waywardbound",
        description: "You are driven by the search for something novel, the unknown ahead, and wanderlust.",
        examples: [
            {
                id: "survival",
                attributes: ["intellect", "instinct"]
            },
            {
                id: "perception_one_sense",
                attributes: ["instinct"]
            },
            {
                id: "nature",
                attributes: ["intellect", "instinct"]
            },
            {
                id: "charm",
                attributes: ["influence"]
            },
            {
                id: "deception",
                attributes: ["influence"]
            },
            {
                id: "fitness",
                attributes: ["body"]
            }
        ]
    },
    {
        id: "knowledgebound",
        description: "You are driven by the desire to acquire knowledge, whether it is for your own or someone else's benefit.",
        examples: [
            {
                id: "arcana",
                attributes: ["intellect", "instinct", "influence"]
            },
            {
                id: "medicine",
                attributes: ["dexterity", "intellect", "instinct"]
            },
            {
                id: "religion",
                attributes: ["intellect", "instinct"]
            },
            {
                id: "lore",
                attributes: ["intellect", "instinct"]
            },
            {
                id: "logic",
                attributes: ["intellect"]
            }
        ]
    },
    {
        id: "fatebound",
        description: "You are driven by a vision, a prophecy or fate, whether it is true or not.",
        examples: [
            {
                id: "religion",
                attributes: ["intellect", "instinct"]
            },
            {
                id: "arcana",
                attributes: ["intellect", "instinct", "influence"]
            },
            {
                id: "occultism",
                attributes: ["intellect"]
            },
            {
                id: "history",
                attributes: ["intellect"]
            },
            {
                id: "lore",
                attributes: ["intellect", "instinct"]
            }
        ]
    },
    {
        id: "debtbound",
        description: "You are driven by paying off debts, taking revenge or making amends for a disgrace.",
        examples: [
            {
                id: "endurance",
                attributes: ["body"]
            },
            {
                id: "intimidation",
                attributes: ["body", "influence"]
            },
            {
                id: "deception",
                attributes: ["dexterity", "influence"]
            },
            {
                id: "lore",
                attributes: ["intellect", "instinct"]
            }
        ]
    }
];

export function motivationPassive(motivationId: string | null) : Ability | undefined {
    return ABILITIES.find((a) =>
        a.source.type === "motivation"
        && a.source.motivationId === motivationId);
}

export function isMotivationComplete(
    motivationId: string | null,
    draft: ProficiencyDraft
) : boolean {
    return motivationId !== null && isProficiencyDraftComplete(draft);
}