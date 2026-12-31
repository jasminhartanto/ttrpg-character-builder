import type { Source } from "./source";
import type { Effect } from "./effects";

export type AbilityKind = "active" | "passive";

export type Ability = {
    id: string;
    kind: AbilityKind;
    source: Source;
    effects?: Effect[];
};

export const ABILITIES: Ability[] = [
    // ---------- EARTHLY ----------------
    {
        id: "tenacity",
        kind: "passive",
        source: { type: "origin", originId: "earthly" }
    },
    {
        id: "broad_knowledge",
        kind: "passive",
        source: { type: "origin", originId: "earthly" }
    },
    {
        id: "versatility",
        kind: "passive",
        source: { type: "origin", originId: "earthly" },
        effects: [ { type: "sparks", amount: 1 } ]
    },
    {
        id: "luck",
        kind: "active",
        source: { type: "origin", originId: "earthly" }
    },
    {
        id: "comradery",
        kind: "active",
        source: { type: "origin", originId: "earthly" }
    },
    {
        id: "stampede",
        kind: "active",
        source: { type: "origin", originId: "earthly" }
    },
    {
        id: "shape_luck",
        kind: "active",
        source: {
            type: "origin",
            originId: "earthly",
            peopleId: "halfling"
        }
    },

    // ---------FEY-----------
    {
        id: "magic_resistance",
        kind: "passive",
        source: { type: "origin", originId: "fey" },
        effects: [
            {
                type: "defenseBonus",
                defense: "mentalResistance",
                amount: 1
            }
    ]
    },
    {
        id: "magic_curiosity",
        kind: "passive",
        source: { type: "origin", originId: "fey" }
    },
{
        id: "light_footed",
        kind: "passive",
        source: { type: "origin", originId: "fey" }
    },
    {
        id: "fey_step",
        kind: "active",
        source: { type: "origin", originId: "fey" }
    },
    {
        id: "glamour",
        kind: "active",
        source: { type: "origin", originId: "fey" }
    },
    // -------- BESTIAL ---------
    {
        id: "natural_weapons",
        kind: "passive",
        source: { type: "origin", originId: "bestial" }
    },
    {
        id: "anatomic_advantage",
        kind: "passive",
        source: { type: "origin", originId: "bestial" }
    },
    {
        id: "beast_sense",
        kind: "passive",
        source: { type: "origin", originId: "bestial" }
    },
    {
        id: "roar",
        kind: "active",
        source: { type: "origin", originId: "bestial" }
    },
    {
        id: "adrenaline",
        kind: "active",
        source: { type: "origin", originId: "bestial" }
    },
    {
        id: "dash",
        kind: "active",
        source: { type: "origin", originId: "bestial" }
    },
    // -------- PLANAR -----------
    {
        id: "elemental_blood",
        kind: "passive",
        source: { type: "origin", originId: "planar" }
    },
    {
        id: "elemental_aura",
        kind: "passive",
        source: { type: "origin", originId: "planar" }
    },
    {
        id: "astral_eye",
        kind: "passive",
        source: { type: "origin", originId: "planar" }
    },
    {
        id: "natural_armor",
        kind: "passive",
        source: { type: "origin", originId: "planar", peopleId: "dragonborn" },
        effects: [
            {
                type: "defenseBonus",
                defense: "armorClass",
                amount: 1
            }
        ]
    },
    {
        id: "discharge",
        kind: "active",
        source: { type: "origin", originId: "planar", peopleId: "genasi" }
    },
    {
        id: "planar_movement",
        kind: "active",
        source: { type: "origin", originId: "planar" }
    },
    {
        id: "divine_blessing",
        kind: "active",
        source: { type: "origin", originId: "planar", peopleId: "aasimar" }
    },
    {
        id: "devils_bargain",
        kind: "active",
        source: { type: "origin", originId: "planar", peopleId: "tiefling" }
    },
    {
        id: "dragons_breath",
        kind: "active",
        source: { type: "origin", originId: "planar", peopleId: "dragonborn" }
    },
    // ---------- UNDEAD -------------
    {
        id: "dead_anatomy",
        kind: "passive",
        source: { type: "origin", originId: "undead" }
    },
    {
        id: "undead_body",
        kind: "passive",
        source: { type: "origin", originId: "undead" }
    },
    {
        id: "deathly_cold",
        kind: "passive",
        source: { type: "origin", originId: "undead" }
    },
    {
        id: "defying_death",
        kind: "active",
        source: { type: "origin", originId: "undead" }
    },
    {
        id: "necrotic_bite",
        kind: "active",
        source: { type: "origin", originId: "undead", peopleId: "vampire" }
    },
    {
        id: "longing_for_revenge",
        kind: "active",
        source: { type: "origin", originId: "undead", peopleId: "revenant" }
    },
    {
        id: "wraithlike",
        kind: "active",
        source: { type: "origin", originId: "undead", peopleId: "ghost" }
    },
    {
        id: "unnerving_presence",
        kind: "active",
        source: { type: "origin", originId: "undead", peopleId: "zombie" }
    },
    {
        id: "past_life",
        kind: "active",
        source: { type: "origin", originId: "undead", peopleId: "skeleton" }
    },
    // --------- MOTIVATIONS --------------
    {
        id: "protective_shield",
        kind: "passive",
        source: { type: "motivation", motivationId: "hearthbound"}
    },
    {
        id: "diminish",
        kind: "passive",
        source: { type: "motivation", motivationId: "oathbound"}
    },
    {
        id: "free_spirit",
        kind: "passive",
        source: { type: "motivation", motivationId: "waywardbound"}
    },
    {
        id: "buried_knowledge",
        kind: "passive",
        source: { type: "motivation", motivationId: "knowledgebound"}
    },
    {
        id: "steer_destiny",
        kind: "passive",
        source: { type: "motivation", motivationId: "fatebound"}
    },
    {
        id: "debt_collector",
        kind: "passive",
        source: { type: "motivation", motivationId: "debtbound"}
    }
]

export function availableAbilities(
    originId: string | null,
    peopleId: string | null,
    kind: AbilityKind
) : Ability[] {
    return ABILITIES.filter((a) =>
        a.source.type === "origin"
        && a.source.originId === originId
        && (a.source.peopleId === undefined
            || a.source.peopleId === peopleId)
        && a.kind === kind);
}

export function findAbilities(ids: (string | null)[]): Ability[] {
    return ABILITIES.filter((a) => ids.includes(a.id));
}