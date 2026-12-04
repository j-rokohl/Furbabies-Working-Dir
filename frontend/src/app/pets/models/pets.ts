export type PetSex = 'Male' | 'Female' | 'Unknown';
export type AdoptionStatus = 'Available' | 'Pending' | 'Adopted';

export interface Pet {
    _id: string;
    animalId?: string;
    name: string;
    species: string;
    breed?: string;
    ageMonths: number;
    ageLabel?: string;
    color: string;
    sex: PetSex;
    intakeDate: string;
    adoptionFee: number;
    status: AdoptionStatus;
    location?: string;
    description?: string;
    photo?: string;
}

export interface PetsApiResponse {
    status: string;
    results: number;
    requestedAt: string;
    data: {
        pets: Pet[];
    };
}

export interface PetInput {
    animalId?: string;
    name: string;
    species: string;
    breed?: string;
    ageMonths: number;
    ageLabel?: string;
    color: string;
    sex: PetSex;
    intakeDate: string;
    adoptionFee: number;
    status?: AdoptionStatus;
    location?: string;
    description?: string;
    photo?: string;
}

export interface PetApiResponse {
    status: string;
    data: {
        pet: Pet;
    };
}