import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

interface Serie {
  id: number;
  name: string;
  channel: string;
  seasons: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  template: `
    <div class="container mt-4">
      <h2 class="mb-4">Series de Televisión</h2>
      
      <table class="table table-striped table-bordered" *ngIf="series.length > 0">
        <thead class="table-dark">
          <tr>
            <th scope="col">#</th>
            <th scope="col">Nombre</th>
            <th scope="col">Canal</th>
            <th scope="col">Temporadas</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let serie of series">
            <th scope="row">{{ serie.id }}</th>
            <td>{{ serie.name }}</td>
            <td>{{ serie.channel }}</td>
            <td>{{ serie.seasons }}</td>
          </tr>
        </tbody>
      </table>
      
      <div class="mt-3 p-3 bg-light rounded" *ngIf="series.length > 0">
        <h5 class="mb-0">Promedio de temporadas: {{ getAverageSeasons() }}</h5>
      </div>

      <div *ngIf="series.length === 0" class="text-center">
        <p>Cargando series...</p>
      </div>
    </div>
  `,
  styles: [`
    .table th, .table td {
      vertical-align: middle;
    }
    .container {
      max-width: 800px;
    }
  `]
})
export class AppComponent implements OnInit {
  series: Serie[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<Serie[]>('https://gist.githubusercontent.com/josejbocanegra/8490b48961a69dcd2bfd8a360256d0db/raw/34ff30dbc32392a69eb0e08453a3fc975a3890f0/series.json')
      .subscribe(data => {
        this.series = data;
      });
  }

  getAverageSeasons(): string {
    if (this.series.length === 0) return '0';
    const total = this.series.reduce((sum, serie) => sum + serie.seasons, 0);
    return (total / this.series.length).toFixed(0);
  }
}