import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { Receta } from '../models/receta.model';
import { environment } from '../../environments/environment';

export interface CategoriaResumen {
  nombre: string;
  cantidad: number;
}


// 'root' = un solo service para toda la app, Angular lo crea una vez y lo reparte
@Injectable({ providedIn: 'root' })
export class RecetasService {
  // arranca vacío; cargarRecetas() lo llena con los datos del JSON
  private recetas$ = new BehaviorSubject<Receta[]>([]);

  // para no volver a leer el JSON cada vez que se abre una página
  private cargado = false;

  // Angular me pasa el HttpClient por el constructor
  constructor(private http: HttpClient) { }

  // lee recetas.json una sola vez y guarda las recetas en recetas$
  cargarRecetas(): Observable<Receta[]> {
    if (this.cargado) {
      // ya las tengo, devuelvo las que están
      return of(this.recetas$.value);
    }
    return this.http.get<Receta[]>(environment.recetasUrl).pipe(
      // tap = "hacer algo" con los datos sin cambiarlos
      tap((recetas) => {
        this.recetas$.next(recetas);
        this.cargado = true;
      })
    );
  }

  getRecetas(): Observable<Receta[]> {
    // asObservable() = lo dejo solo para que lo lean, no para que lo modifiquen
    return this.recetas$.asObservable();
  }

  getCategoriasConCantidad(): Observable<CategoriaResumen[]> {
    // pipe + map: cada vez que cambian las recetas, recalculo el resumen solo
    return this.recetas$.pipe(
      map((recetas) => {
        const categorias = recetas.map((r) => r.categoria);
        const nombresUnicos = [...new Set(categorias)]; // sin repetidos
        return nombresUnicos.map((nombre) => ({
          nombre,
          cantidad: recetas.filter((r) => r.categoria === nombre).length,
        }));
      })
    );
  }

  getRecetasPorCategoria(categoria: string): Observable<Receta[]> {
    return this.recetas$.pipe(
      map((recetas) => recetas.filter((r) => r.categoria === categoria))
    );
  }

  getFavoritos(): Observable<Receta[]> {
    // mismo truco de siempre: filtro, y como viene de recetas$ se actualiza solo
    return this.recetas$.pipe(map((recetas) => recetas.filter((r) => r.favorito)));
  }

  toggleFavorito(id: number): void {
    // hago una copia del array (no lo toco directo), si no Angular no se entera del cambio
    const actualizadas = this.recetas$.value.map((r) =>
      r.id === id ? { ...r, favorito: !r.favorito } : r
    );
    this.recetas$.next(actualizadas);
  }
}
