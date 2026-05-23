import { Component, OnInit, signal } from '@angular/core';
import { MovieService } from '../../services/movie.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Movie } from '../../models/movie.interface';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';

@Component({
  selector: 'app-movies-detail',
  standalone: true,
  imports: [
    MatButtonModule,
    MatExpansionModule
  ],
  templateUrl: './movies-detail.component.html',
  styleUrl: './movies-detail.component.scss'
})
export class MoviesDetailComponent implements OnInit {

  movieDetail = signal<Movie>({
  id: 0,
  title: '',
  overview: '',
  poster_path: '',
  release_date: '',
  vote_average: 0,
  });

  constructor(
    private movieService: MovieService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const identifier = this.activatedRoute.snapshot.paramMap.get('id');
    console.log('Identifier --> ', identifier);

    if (identifier) {
      this.movieService.getMovieById(identifier).subscribe((img) => {
        if (!img) {
          this.router.navigateByUrl('/');
        }
        this.movieDetail.set(img);
        console.log('movieDetail --> ', this.movieDetail());
      })
    }
  }

  goBack(): void {
  this.router.navigate(['/']); 
}

}
