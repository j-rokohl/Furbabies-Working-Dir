import { CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Pet } from '../../models/pets';
import { RouterLink } from '@angular/router';

@Component ({
    selector: 'app-pet-list',
    standalone: true,
    imports: [CurrencyPipe, RouterLink],
    templateUrl: './pet-list.html',
    styleUrl: 'pet-list.css',
})

export class PetList {
    @Input() pets: Pet[] = [];
    @Input() isLoading = false;
    @Input() errorMessage = '';
    @Input() deletingId: string | null = null;

    @Output() refreshRequested = new EventEmitter<void>();
    @Output() editRequested = new EventEmitter<Pet>();
    @Output() deleteRequested = new EventEmitter<Pet>();
}