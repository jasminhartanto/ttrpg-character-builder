import type { SkillTree } from "./nodes"

export const BASE_HUB_ID = "base";
export const BASE_HUB_TREE: SkillTree = {
    hubs: [
        {
            id: BASE_HUB_ID,
            prerequisites: []
        }
    ],
    nodes: [
        {
            id: "base_origin",
            hubId: BASE_HUB_ID,
            positionX: 60,
            positionY: 340,
            effects: [{ type: "chooseOrigin" }],
            gate: "entry"
        },
        {
            id: "base_ap",
            hubId: BASE_HUB_ID,
            positionX: 180,
            positionY: 340,
            effects: [
                {
                    type: "spendAp"

                },
                {
                    type: "ap",
                    amount: 5
                }
            ]
        },
        {
            id: "base_motivation",
            hubId: BASE_HUB_ID,
            positionX: 300,
            positionY: 340,
            effects: [{ type: "chooseMotivation" }]
        },
        {
            id: "base_cp",
            hubId: BASE_HUB_ID,
            positionX: 420,
            positionY: 340,
            effects: [
                {
                    type: "spendCp",
                    allowFlaws: true
                },
                {
                    type: "cp",
                    amount: 3
                }
            ]
        },
        // ----- WEAPONS -------
        {
            id: "base_blunt",
            hubId: BASE_HUB_ID,
            positionX: 590,
            positionY: 60,
            effects: [
                {
                    type: "weaponLevel",
                    weapon: "blunt",
                    amount: 1
                }
            ]
        },
        {
            id: "base_thrown",
            hubId: BASE_HUB_ID,
            positionX: 590,
            positionY: 130,
            effects: [
                {
                    type: "weaponLevel",
                    weapon: "thrown",
                    amount: 1
                }
            ]
        },
        {
            id: "base_fast",
            hubId: BASE_HUB_ID,
            positionX: 590,
            positionY: 200,
            effects: [
                {
                    type: "weaponLevel",
                    weapon: "fast",
                    amount: 1
                }
            ]
        },
        {
            id: "base_precise",
            hubId: BASE_HUB_ID,
            positionX: 590,
            positionY: 270,
            effects: [
                {
                    type: "weaponLevel",
                    weapon: "precise",
                    amount: 1
                }
            ]
        },
        {
            id: "base_bows",
            hubId: BASE_HUB_ID,
            positionX: 590,
            positionY: 340,
            effects: [
                {
                    type: "weaponLevel",
                    weapon: "bows",
                    amount: 1
                }
            ]
        },
        {
            id: "base_domainSpark",
            hubId: BASE_HUB_ID,
            positionX: 590,
            positionY: 470,
            effects: [
                {
                    type: "chooseDomain"
                }
            ]
        },
        // ---------- DEFENSES -------
        {
            id: "base_parry",
            hubId: BASE_HUB_ID,
            positionX: 760,
            positionY: 90,
            effects: [
                {
                    type: "defenseLevel",
                    defense: "armorClass",
                    amount: 1
                }
            ]
        },
        {
            id: "base_dodge",
            hubId: BASE_HUB_ID,
            positionX: 760,
            positionY: 250,
            effects: [
                {
                    type: "defenseLevel",
                    defense: "evasion",
                    amount: 1
                }
            ]
        },
        {
            id: "base_mentalDefense",
            hubId: BASE_HUB_ID,
            positionX: 760,
            positionY: 420,
            effects: [
                {
                    type: "defenseLevel",
                    defense: "mentalResistance",
                    amount: 1
                }
            ]
        },
        // -------------- ARMOR -------------
        {
            id: "base_armor",
            hubId: BASE_HUB_ID,
            positionX: 920,
            positionY: 170,
            effects: [
                {
                    type: "defenseBonus",
                    defense: "armorClass",
                    amount: 1
                }
            ]
        },
        {
            id: "base_mageRobes",
            hubId: BASE_HUB_ID,
            positionX: 920,
            positionY: 430,
            effects: [
                {
                    type: "defenseBonus",
                    defense: "mentalResistance",
                    amount: 1
                }
            ]
        },
        {
            id: "base_shields",
            hubId: BASE_HUB_ID,
            positionX: 1060,
            positionY: 300,
            effects: [
                {
                    type: "defenseBonus",
                    defense: "armorClass",
                    amount: 1
                }
            ]
        },
        // ------------ SINKS ------------
        {
            id: "base_willpower",
            hubId: BASE_HUB_ID,
            positionX: 760,
            positionY: 590,
            effects: [
                {
                    type: "wp",
                    amount: 2
                }
            ],
            maxTimes: Infinity
        },
        {
            id: "base_increaseHp",
            hubId: BASE_HUB_ID,
            positionX: 920,
            positionY: 580,
            effects: [
                {
                    type: "hp",
                    amount: 5
                }
            ],
            maxTimes: Infinity
        },
        {
            id: "base_increaseCp",
            hubId: BASE_HUB_ID,
            positionX: 920,
            positionY: 655,
            effects: [
                {
                    type: "spendCp",
                    allowFlaws: false
                },
                {
                    type: "cp",
                    amount: 1
                }
            ],
            maxTimes: Infinity
        },
        // ---------- START ADVENTURE ----------
        {
            id: "base_startAdventure",
            hubId: BASE_HUB_ID,
            positionX: 1060,
            positionY: 530,
            effects: [],
            gate: "exit",
            cost: 0,
            requiresAllSparksSpent: true
        },
    ],
    edges: [
        { from: "base_origin", to: "base_ap" },
        { from: "base_ap", to: "base_motivation" },
        { from: "base_motivation", to: "base_cp" },
        { from: "base_cp", to: "base_blunt" },
        { from: "base_cp", to: "base_thrown" },
        { from: "base_cp", to: "base_fast" },
        { from: "base_cp", to: "base_precise" },
        { from: "base_cp", to: "base_bows" },
        { from: "base_cp", to: "base_domainSpark" },
        { from: "base_blunt", to: "base_parry" },
        { from: "base_blunt", to: "base_mentalDefense" },
        { from: "base_thrown", to: "base_parry" },
        { from: "base_thrown", to: "base_dodge" },
        { from: "base_thrown", to: "base_mentalDefense" },
        { from: "base_fast", to: "base_dodge" },
        { from: "base_fast", to: "base_mentalDefense" },
        { from: "base_precise", to: "base_dodge" },
        { from: "base_precise", to: "base_mentalDefense" },
        { from: "base_bows", to: "base_dodge" },
        { from: "base_bows", to: "base_mentalDefense" },
        { from: "base_domainSpark", to: "base_mentalDefense" },
        { from: "base_parry", to: "base_armor" },
        { from: "base_dodge", to: "base_armor" },
        { from: "base_armor", to: "base_shields" },
        { from: "base_domainSpark", to: "base_mageRobes" },
        { from: "base_domainSpark", to: "base_willpower" },
        { from: "base_mageRobes", to: "base_shields" },
        { from: "base_parry", to: "base_increaseHp" },
        { from: "base_dodge", to: "base_increaseHp" },
        { from: "base_mentalDefense", to: "base_increaseHp" },
        { from: "base_parry", to: "base_increaseCp" },
        { from: "base_dodge", to: "base_increaseCp" },
        { from: "base_mentalDefense", to: "base_increaseCp" },
        { from: "base_parry", to: "base_startAdventure" },
        { from: "base_dodge", to: "base_startAdventure" },
        { from: "base_mentalDefense", to: "base_startAdventure" }
    ]
}