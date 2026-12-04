import { readFileSync } from "node:fs";
import { writeFile } from "node:fs/promises";

export const petsUrl = new URL('./pets.json', import.meta.url);

export const pets = JSON.parse(readFileSync(petsUrl, 'utf8'));

export function findPetById(id){
    return pets.find((pet) => pet.id === id);
}

export function getNextPetId(){
    if (pets.length === 0) return 1;
    return Math.max(...pets.map((pet) => pet.id)) + 1;

}

export async function savePets(params){
    await writeFile(petsUrl, JSON.stringify(pets, null, 2), "utf8")
}