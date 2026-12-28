import type { Character } from "../rules/character";

const STORAGE_KEY = "character";

export function saveCharacter(character: Character): void {
    const text = JSON.stringify(character);
    localStorage.setItem(STORAGE_KEY, text);
}

export function loadCharacter(): Character | null {
    const charText = localStorage.getItem(STORAGE_KEY);
    if (charText === null)
        return null;

    return JSON.parse(charText) as Character;
}