import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PetService } from '../../services/pet.service';
import { Pet } from '../../models/pets';
import { finalize } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-pet-detail-page',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './pet-detail-page.html',
  styleUrl: './pet-detail-page.css',
})
export class PetDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly petService = inject(PetService);

  pet = signal<Pet | null>(null);
  isLoading = signal(true);
  errorMessage = signal('');
  private petId = '';

  ngOnInit(): void {
    this.petId = this.route.snapshot.paramMap.get('id') ?? '';
    if (!this.petId) {
      this.errorMessage.set('The pet ID is missing from this address.');
      this.isLoading.set(false);
      return;
    }
    this.loadPet();
  }

  loadPet(): void{
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.petService.getPet(this.petId).pipe(finalize(()=> this.isLoading.set(false))).subscribe({
      next: (pet) => this.pet.set(pet),
      error: (error: unknown) => this.errorMessage.set(this.getErrorMessage(error)),
    });
  }

  private getErrorMessage(error: unknown): string{
    if(error instanceof HttpErrorResponse){
      if (error.status === 400){
        return 'The API could not find an Pet with this ID.'
      }
      return 'The Pet requested failed (HTTP ' + error.status + ').';
    }
    return 'The product could not be loaded. Please try again.';
  }
}
