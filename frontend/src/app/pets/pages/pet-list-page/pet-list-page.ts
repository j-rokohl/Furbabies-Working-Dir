import { Component, inject, OnInit, signal } from '@angular/core';
import { PetService } from '../../services/pet.service';
import { PetList } from '../../components/pet-list/pet-list';
import { Pet } from '../../models/pets';
import { finalize } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-pet-list-page',
  standalone: true,
  imports: [PetList],
  templateUrl: './pet-list-page.html',
  styleUrl: './pet-list-page.css',
})

export class PetListPage implements OnInit{
  private readonly petService = inject(PetService)

  pets = signal<Pet[]>([]);
  isLoading = signal(false);
  errorMessage = signal('');
  deleteErrorMessage = signal('');
  successMessage = signal('');
  deletingId = signal<string | null>(null);

  ngOnInit(): void{
    this.loadPets();
  }

  loadPets(): void{
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.deleteErrorMessage.set('');
    this.petService
    .getPets()
    .pipe(finalize(()=> this.isLoading.set(false))).subscribe({
      next: (pets) => this.pets.set(pets),
      error: (error: unknown) => this.errorMessage.set(this.getErrorMessage(error)),
    });
  }

  deletePet(pet: Pet): void{
    const confirmed = window.confirm('Delete "' + pet.name + '"? This cannot be undone.');
    if (!confirmed){
      return;
    }

    this.deletingId.set(pet._id);
    this.deleteErrorMessage.set('');
    this.successMessage.set('');

    this.petService.deletePet(pet._id).pipe(finalize(() => this.deletingId.set(null))).subscribe({
      next: () => {
        this.loadPets();
        this.successMessage.set( '"' + pet.name +'" was deleted.');
      },
      error: (error: unknown) => this.deleteErrorMessage.set(this.getErrorMessage(error)),
    });
  }

  private getErrorMessage(error: unknown): string{
    if(error instanceof HttpErrorResponse){
      const apiMessage: unknown = error.error?.message;
      if (typeof apiMessage === 'string'){
        return apiMessage;
      }
      return 'The request failed (HTTP ' + error.status + '). Check the api and try again.';
    }
    return 'The request could not be loaded. Please try again.';
  }
}
