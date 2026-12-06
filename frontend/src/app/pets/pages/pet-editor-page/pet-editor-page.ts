import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PetService } from '../../services/pet.service';
import { Pet } from '../../models/pets';
import { finalize } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { PetForm } from '../../components/pet-form/pet-form';

@Component({
  selector: 'app-pet-editor-page',
  imports: [PetForm, RouterLink],
  templateUrl: './pet-editor-page.html',
  styleUrl: './pet-editor-page.css',
})

export class PetEditorPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly petService = inject(PetService);

  petToEdit = signal<Pet | null>(null);
  isLoading = signal(false);
  errorMessage = signal('');
  private petId = '';

  ngOnInit(): void {
    this.petId = this.route.snapshot.paramMap.get('id') ?? '';
    if (this.petId) {
      this.loadPet();
    }
  }

  loadPet(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.petService.getPet(this.petId).pipe(finalize(() => this.isLoading.set(false))).subscribe({
      next: (pet) => this.petToEdit.set(pet),
      error: (error: unknown) => this.errorMessage.set(this.getErrorMessage(error)),
    });
  }

  onPetSaved(): void {
    if (this.petId) {
      this.router.navigate(['/pet', this.petId]);
      return;
    }
    this.router.navigate(['/pets']);
  }

  onEditCancelled(): void {
    if (this.petId) {
      this.router.navigate(['/pet', this.petId]);
      return;
    }
    this.router.navigate(['/pets']);
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 400) {
        return 'The API could not find an Pet with this ID.'
      }
      return 'The Pet requested failed (HTTP ' + error.status + ').';
    }
    return 'The Pet could not be loaded. Please try again.';
  }
}
