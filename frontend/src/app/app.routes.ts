import { Routes } from '@angular/router';
import { petRoutes } from './pets/pet.routes';
import { NotFoundPage } from './not-found-page';


export const routes: Routes = [
    {path: '', pathMatch: 'full', redirectTo: 'pets'}, 
    ...petRoutes, 
    {path: '**', component: NotFoundPage },
];
