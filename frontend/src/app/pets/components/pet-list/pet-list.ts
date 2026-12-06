import { Component, EventEmitter, Input, Output, signal, SimpleChanges } from '@angular/core';
import { Pet } from '../../models/pets';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';

@Component ({
    selector: 'app-pet-list',
    standalone: true,
    imports: [RouterLink, CurrencyPipe],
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

    // Paginate:
    pageSize = 9;
    currentPage = signal(1);

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['pets']) {
            const maxPage = Math.max(1, Math.ceil(this.pets.length / this.pageSize));
            if (this.currentPage() > maxPage) {
                this.currentPage.set(1);
            }
        }
    }

    totalPages(): number {
        return Math.max(1, Math.ceil(this.pets.length / this.pageSize));
    }

    pagedPets(): Pet[] {
        const start = (this.currentPage() - 1) * this.pageSize;
        return this.pets.slice(start, start + this.pageSize);
    }

    pageNumbers(): number[] {
        return Array.from({ length: this.totalPages() }, (_, i) => i + 1);
    }

    goToPage(page: number): void {
        const clamped = Math.min(Math.max(1, page), this.totalPages());
        this.currentPage.set(clamped);
    }

    startItem(): number {
        if (this.pets.length === 0) {
            return 0;
        }
        return (this.currentPage() - 1) * this.pageSize + 1;
    }

    endItem(): number {
        return Math.min(this.currentPage() * this.pageSize, this.pets.length);
    }
}