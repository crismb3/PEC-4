import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Movie } from '../../models/movie.interface';
import { MovieService } from '../../services/movie.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MovieGridComponent } from "../../components/movie-grid/movie-grid.component";
import { MovieCardComponent } from "../../components/movie-card/movie-card.component"; 



@Component({
  selector: 'app-movies-list',
  standalone: true,
  imports: [
    RouterLink,
    MatProgressSpinnerModule,
    MatTableModule,
    MatCardModule,
    MovieGridComponent,
    MovieCardComponent
],
  templateUrl: './movies-list.component.html',
  styleUrl: './movies-list.component.scss'
})
export class MoviesListComponent implements OnInit {
  movies = signal<Movie[]>([]);
  loading = signal<boolean>(true);

  vista = signal<string>('tabla');

  displayedColumns: string[] = ['id', 'title'];

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.loading.set(true);     
    this.movieService.getMovies().subscribe((res) => {
      this.movies.set(res.results.slice(0, 20));
      this.loading.set(false);
    });
  }
}