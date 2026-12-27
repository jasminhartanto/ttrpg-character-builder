export type Domain = {
    id: string
};

export const DOMAINS = [
    {
        id: "fire"
    },
    {
        id: "water"
    },
    {
        id: "air"
    },
    {
        id: "earth"
    },
    {
        id: "nature"
    }
] as const satisfies Domain[];

export type DomainId = (typeof DOMAINS)[number]["id"];