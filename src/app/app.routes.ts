import { Routes } from '@angular/router';
import { MoviesListComponent } from './pages/movies-list/movies-list.component';
import { MoviesDetailComponent } from './pages/movies-detail/movies-detail.component';

export const routes: Routes = [
    { path: '', redirectTo: 'movies', pathMatch: 'full' },
    { path: 'movies', component: MoviesListComponent },
    { path: 'movies/:id', component: MoviesDetailComponent },
];
