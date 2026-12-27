export type Source =
    | { type: "origin"; originId: string; peopleId?: string }
    | { type: "motivation"; motivationId: string }
    | { type: "cp"; step: number }
    | { type: "node"; nodeId: string };