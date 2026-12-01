import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { CategoriaResumen, RecetasService } from '../../services/recetas.service';

@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.page.html',
  styleUrls: ['./categorias.page.scss'],
  standalone: false,
})
export class CategoriasPage implements OnInit {
  categorias$!: Observable<CategoriaResumen[]>;
  // mientras sea true, muestro el spinner
  cargando = true;
  // si falla la lectura del JSON, muestro un mensaje de error
  error = false;

  // Router sirve para navegar desde código, no solo con un link en el HTML
  constructor(private recetasService: RecetasService, private router: Router) { }

  ngOnInit() {
    // pido al service que lea el JSON 
    this.recetasService.cargarRecetas().subscribe({
      next: () => (this.cargando = false),
      error: () => {
        this.cargando = false;
        this.error = true;
      },
    });
    this.categorias$ = this.recetasService.getCategoriasConCantidad();
  }

  verRecetas(categoria: string) {
    // voy a Recetas pero le mando la categoría como parámetro en la URL
    this.router.navigate(['/tabs/recetas'], { queryParams: { categoria } });
  }
}
