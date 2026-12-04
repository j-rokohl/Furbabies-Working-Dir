export interface Pet {
    _id: string;
    name: string;
    description?: string;
    category: string;
    price: number;
    photo?: string;
}

export interface PetsApiResponse {
    status: string;
    results: number;
    requestedAt: string;
    data:{
        pets: Pet[];
    }
}

export interface PetInput {
    name: string;
    description?: string;
    category: string;
    price: number;
    photo?: string;
}

export interface PetApiResponse {
    status: string;
    data:{
        pet: Pet;
    }
}