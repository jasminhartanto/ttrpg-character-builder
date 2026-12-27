import type { AttributeId, Stats } from "./attributes"
import { ATTRIBUTES } from "./attributes"

export const MAX_ATTRIBUTE_VALUE = 5;

export function costOfLevel(skillLevel: number): number {
  return Math.ceil(skillLevel / 2);
}

export function totalCost(value: number): number {
  let cost = 0;
  for (let i = 1; i <= value; i++) {
    cost = cost + costOfLevel(i);
  }

  return cost;
}

export function calculateAp(grantedAp: number, spentAp: number) {
  return grantedAp - spentAp;
}

export function calculateSpentAp(stats: Stats, boosts: Stats): number {
  let sum = 0;
  for (const attribute of ATTRIBUTES) {
    const bought = stats[attribute.id];
    const boosted = boosts[attribute.id];
    sum += (totalCost(bought + boosted) - totalCost(boosted));
  }

  return sum;
}

export function canIncreaseStat(currentAp: number, stats: Stats, boosts: Stats, id: AttributeId): boolean {
  const total = stats[id] + boosts[id];
  return currentAp >= costOfLevel(total + 1) && total < MAX_ATTRIBUTE_VALUE;
}

export function canDecreaseStat(stats: Stats, id: AttributeId): boolean {
  return stats[id] > 0;
}
