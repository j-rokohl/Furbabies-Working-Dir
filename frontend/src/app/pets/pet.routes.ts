import { Routes } from "@angular/router";
import { PetDetailPage } from "./pages/pet-detail-page/pet-detail-page";
import { PetEditorPage } from "./pages/pet-editor-page/pet-editor-page";
import { PetListPage } from "./pages/pet-list-page/pet-list-page";

export const petRoutes: Routes = [
    { path: 'pets/new', component: PetEditorPage },
    { path: 'pet/:id/edit', component: PetEditorPage },
    { path: 'pet/:id', component: PetDetailPage },
    { path: 'pets', component: PetListPage },
];