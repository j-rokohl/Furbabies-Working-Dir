import { Component, signal, OnChanges, inject, Input, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Pet, PetInput } from '../../models/pets';
import { PetService } from '../../services/pet.service';
import { finalize } from 'rxjs';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
    selector: 'app-pet-form',
    standalone: true,
    imports: [ReactiveFormsModule],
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
        name: new FormControl('', {
            nonNullable: true,
            validators: [Validators.required],
        }),
        description: new FormControl('', {
            nonNullable: true,
        }),
        category: new FormControl('', {
            nonNullable: true,
            validators: [Validators.required],
        }),
        price: new FormControl(0, {
            nonNullable: true,
            validators: [Validators.required, Validators.min(0)],
        }),
        photo: new FormControl('', {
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
                name: this.petToEdit.name,
                description: this.petToEdit.description ?? '',
                category: this.petToEdit.category,
                price: this.petToEdit.price,
                photo: this.petToEdit.photo ?? '',
            })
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
        const petInput: PetInput = {
            name: values.name.trim(),
            description: values.description.trim(),
            category: values.category.trim(),
            price: values.price,
            photo: values.photo.trim(),
        }

        const petBeingEdited = this.petToEdit;
        const saveRequest = petBeingEdited ? this.petService.updatePet(petBeingEdited._id, petInput) :
            this.petService.createPet(petInput);

        saveRequest.pipe(finalize(() => this.isSaving.set(false))).subscribe({
            next: () => {
                this.successMessage.set(petBeingEdited ? "Pet updated successfully." : "Pet added successfully."
                );
                if (!petBeingEdited) {
                    this.resetForm();
                }
                this.petSaved.emit();
            },
            error: (error: unknown) => {
                this.errorMessage.set(this.getErrorMessage(error));
            }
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
            name: '',
            description: '',
            category: '',
            price: 0,
            photo: '',
        })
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
