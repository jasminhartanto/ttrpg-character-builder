import { createCharacter } from "../rules/character";
import { type Character } from "../rules/character";

const STORAGE_KEY = "character";
const LIST_STORAGE_KEY = "characters";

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

export function loadCharacters(): Character[] {
    const text = localStorage.getItem(LIST_STORAGE_KEY);
    if (text === null)
        return [];
    try {
        const loaded = JSON.parse(text) as Partial<Character>[];
        return loaded.map((c) => completeCharacter(c));
    } catch {
        return [];
    }
}

export function saveToCharacterList(character: Character): void {
    const characters = loadCharacters();
    let newCharacters: Character[];
    
    if (characters.some((c) => c.id === character.id))
         newCharacters = characters.map((c) => c.id === character.id ? character : c);
    else
        newCharacters = [...characters, character];

    const text = JSON.stringify(newCharacters);
    localStorage.setItem(LIST_STORAGE_KEY, text);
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
        return completeCharacter(loaded);
    } catch {
        return null;
    }
}

function completeCharacter(loaded: Partial<Character>): Character {
    return { ...createCharacter(), ...loaded };
}

export async function importCharacter(file: File): Promise<Character | null> {
    const charText = await file.text();
    return parseCharacter(charText);
}