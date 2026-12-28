import { EMPTY_CHARACTER } from "../rules/character";
import { type Character } from "../rules/character";

const STORAGE_KEY = "character";

export function saveCharacter(character: Character): void {
    const text = JSON.stringify(character);
    localStorage.setItem(STORAGE_KEY, text);
}

export function loadCharacter(): Character | null {
    const charText = localStorage.getItem(STORAGE_KEY);
    if (charText === null)
        return null;

    return parseCharacter(charText);
}

export function exportCharacter(character: Character): void {
    const text = JSON.stringify(character, null, 2);
    const file = new Blob([text], {
        type: "application/json"
    });
    const url = URL.createObjectURL(file);
    
    const characterName = character.name.trim();
    const fileName = characterName === "" ? "character" : characterName;

    const link = document.createElement("a");
    link.href = url;
    link.download = fileName + ".json";
    link.click();

    URL.revokeObjectURL(url);
}

function parseCharacter(charText: string): Character | null {
    try {
        const loaded = JSON.parse(charText) as Partial<Character>
        return { ...EMPTY_CHARACTER, ...loaded };
    } catch {
        return null;
    }
}

export async function importCharacter(file: File): Promise<Character | null> {
    const charText = await file.text();
    return parseCharacter(charText);
}