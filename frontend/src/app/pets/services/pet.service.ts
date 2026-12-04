import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Pet, PetsApiResponse, PetInput, PetApiResponse } from '../models/pets';

const PETS_API_URL = 'http://localhost:3000/api/pets/';

@Injectable({providedIn: 'root'})
export class PetService {
    private readonly http = inject(HttpClient);

    getPets(): Observable<Pet []> {
        return this.http
        .get<PetsApiResponse>(PETS_API_URL)
        .pipe(map((response)=> response.data.pets));
    }

    getPet(id: string): Observable<Pet> {
        return this.http.get<PetApiResponse>(PETS_API_URL + id)
        .pipe(map((response)=> response.data.pet));
    }

    createPet(petInput: PetInput): Observable<Pet> {
        return this.http
        .post<PetApiResponse>(PETS_API_URL, petInput)
        .pipe(map((response)=> response.data.pet));
    }

    updatePet(id: string, petInput: PetInput): Observable<Pet> {
        return this.http
        .patch<PetApiResponse>(`${PETS_API_URL}${id}`, petInput)
        .pipe(map((response)=> response.data.pet));
    }

    deletePet(id: string): Observable<void> {
        return this.http.delete<void>(PETS_API_URL + id);
    }
}