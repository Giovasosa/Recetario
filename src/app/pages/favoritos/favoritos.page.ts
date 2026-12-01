import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Receta } from '../../models/receta.model';
import { RecetasService } from '../../services/recetas.service';

@Component({
  selector: 'app-favoritos',
  templateUrl: './favoritos.page.html',
  styleUrls: ['./favoritos.page.scss'],
  standalone: false,
})
export class FavoritosPage implements OnInit {
  favoritos$!: Observable<Receta[]>;
  // mientras sea true, muestro el spinner
  cargando = true;
  // si falla la lectura del JSON, muestro un mensaje de error
  error = false;

  constructor(private recetasService: RecetasService) { }

  ngOnInit() {
    // pido al service que lea el JSON
    this.recetasService.cargarRecetas().subscribe({
      next: () => (this.cargando = false),
      error: () => {
        this.cargando = false;
        this.error = true;
      },
    });
    this.favoritos$ = this.recetasService.getFavoritos();
  }

  toggleFavorito(receta: Receta) {
    this.recetasService.toggleFavorito(receta.id);
  }
}
