import { Component, signal, OnChanges, inject, Input, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { AdoptionStatus, Pet, PetInput, PetSex } from '../../models/pets';
import { PetService } from '../../services/pet.service';
import { finalize } from 'rxjs';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-pet-form',
    standalone: true,
    imports: [ReactiveFormsModule, RouterLink],
    templateUrl: './pet-form.html',
    styleUrl: './pet-form.css',
})

export class PetForm implements OnChanges {
    private readonly petService = inject(PetService);

    @Input() petToEdit: Pet | null = null;
    @Output() petSaved = new EventEmitter<void>();
    @Output() editCancelled = new EventEmitter<void>();

    isSaving = signal(false);
    errorMessage = signal('');
    successMessage = signal('');

    petForm = new FormGroup({
        animalId: new FormControl('', {
            nonNullable: true,
        }),
        name: new FormControl('', {
            nonNullable: true,
            validators: [Validators.required],
        }),
        species: new FormControl('', {
            nonNullable: true,
            validators: [Validators.required],
        }),
        breed: new FormControl('', {
            nonNullable: true,
        }),
        ageMonths: new FormControl(0, {
            nonNullable: true,
            validators: [Validators.required, Validators.min(0)],
        }),
        ageLabel: new FormControl('', {
            nonNullable: true,
        }),
        color: new FormControl('', {
            nonNullable: true,
            validators: [Validators.required],
        }),
        sex: new FormControl<PetSex>('Unknown', {
            nonNullable: true,
            validators: [Validators.required],
        }),
        intakeDate: new FormControl('', {
            nonNullable: true,
            validators: [Validators.required],
        }),
        adoptionFee: new FormControl(0, {
            nonNullable: true,
            validators: [Validators.required, Validators.min(0)],
        }),
        status: new FormControl<AdoptionStatus>('Available', {
            nonNullable: true,
        }),
        location: new FormControl('Fur-Babies Animal Shelter', {
            nonNullable: true,
        }),
        description: new FormControl('', {
            nonNullable: true,
        }),
        photo: new FormControl('./no-photo.jpg', {
            nonNullable: true,
        }),
    });

    ngOnChanges(changes: SimpleChanges): void {
        if (!changes['petToEdit']) {
            return;
        }
        this.errorMessage.set('');

        if (this.petToEdit) {
            this.successMessage.set('');
            this.petForm.setValue({
                animalId: this.petToEdit.animalId ?? '',
                name: this.petToEdit.name,
                species: this.petToEdit.species,
                breed: this.petToEdit.breed ?? '',
                ageMonths: this.petToEdit.ageMonths,
                ageLabel: this.petToEdit.ageLabel ?? '',
                color: this.petToEdit.color,
                sex: this.petToEdit.sex,
                intakeDate: this.petToEdit.intakeDate,
                adoptionFee: this.petToEdit.adoptionFee,
                status: this.petToEdit.status ?? 'Available',
                location: this.petToEdit.location ?? 'Fur-Babies Animal Shelter',
                description: this.petToEdit.description ?? '',
                photo: this.petToEdit.photo ?? './no-photo.jpg',
            });
        } else {
            this.resetForm();
        }
    }

    savePet(): void {
        if (this.petForm.invalid) {
            this.petForm.markAllAsTouched();
            return;
        }

        this.errorMessage.set('');
        this.successMessage.set('');
        this.isSaving.set(true);

        const values = this.petForm.getRawValue();
        const trimmedBreed = values.breed.trim();
        const trimmedAnimalId = values.animalId.trim();
        const trimmedAgeLabel = values.ageLabel.trim();
        const trimmedLocation = values.location.trim();
        const trimmedPhoto = values.photo.trim();

        const petInput: PetInput = {
            animalId: trimmedAnimalId || undefined,
            name: values.name.trim(),
            species: values.species.trim(),
            breed: trimmedBreed || undefined,
            ageMonths: Number(values.ageMonths),
            ageLabel: trimmedAgeLabel || undefined,
            color: values.color.trim(),
            sex: values.sex,
            intakeDate: values.intakeDate.trim(),
            adoptionFee: Number(values.adoptionFee),
            status: values.status,
            location: trimmedLocation || 'Fur-Babies Animal Shelter',
            description: values.description.trim(),
            photo: trimmedPhoto || './no-photo.jpg',
        };

        const petBeingEdited = this.petToEdit;
        const saveRequest = petBeingEdited
            ? this.petService.updatePet(petBeingEdited._id, petInput)
            : this.petService.createPet(petInput);

        saveRequest.pipe(finalize(() => this.isSaving.set(false))).subscribe({
            next: () => {
                this.successMessage.set(
                    petBeingEdited ? 'Pet updated successfully.' : 'Pet added successfully.'
                );
                if (!petBeingEdited) {
                    this.resetForm();
                }
                this.petSaved.emit();
            },
            error: (error: unknown) => {
                this.errorMessage.set(this.getErrorMessage(error));
            },
        });
    }

    cancelEdit(): void {
        this.errorMessage.set('');
        this.successMessage.set('');
        this.editCancelled.emit();
    }

    clearMessages(): void {
        this.errorMessage.set('');
        this.successMessage.set('');
    }

    private resetForm(): void {
        this.petForm.reset({
            animalId: '',
            name: '',
            species: '',
            breed: '',
            ageMonths: 0,
            ageLabel: '',
            color: '',
            sex: 'Unknown',
            intakeDate: '',
            adoptionFee: 0,
            status: 'Available',
            location: 'Fur-Babies Animal Shelter',
            description: '',
            photo: './no-photo.jpg',
        });
    }

    private getErrorMessage(error: unknown): string {
        if (error instanceof HttpErrorResponse) {
            const apiMessage: unknown = error.error?.message;
            if (typeof apiMessage === 'string') {
                return apiMessage;
            }
            return `The save request failed (HTTP ${error.status}). Check the pet details and API`;
        }
        return 'The pet could not be saved. Please try again.';
    }
}