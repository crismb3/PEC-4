import { Component, Input } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-movie-grid',
  standalone: true,
  imports: [MatTableModule,
    RouterModule
  ],
  templateUrl: './movie-grid.component.html',
  styleUrl: './movie-grid.component.scss'
})
export class MovieGridComponent {
  @Input({ required: true }) movies: any[] = [];
  displayedColumns: string[] = ['id', 'title'];
}
