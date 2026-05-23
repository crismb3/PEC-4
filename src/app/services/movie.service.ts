import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MovieResponse } from '../models/movie.interface';
import { Movie } from '../models/movie.interface';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})

export class MovieService {
  private apiKey = environment.apiKey;
  private baseUrl = 'https://api.themoviedb.org/3';


  constructor(private http: HttpClient) { }

  getMovies(): Observable<MovieResponse> {
    const url = `${this.baseUrl}/movie/popular?api_key=${this.apiKey}&language=es-ES&page=1`;
    return this.http.get<MovieResponse>(url);
  }

  getPosterUrl(posterPath: string): string {
  return `https://image.tmdb.org/t/p/w500${posterPath}`;
  }

  getMovieById(id: string): Observable<Movie> {
    const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${this.apiKey}&language=es-ES`;
    return this.http.get<Movie>(url);
  }

}
