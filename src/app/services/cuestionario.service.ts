import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pregunta } from '../models/pregunta.model';
import { environment } from '../../environments/environment';


// 'root' = un solo service para toda la app, igual que RecetasService
@Injectable({ providedIn: 'root' })
export class CuestionarioService {
  // Angular me pasa el HttpClient por el constructor
  constructor(private http: HttpClient) { }

  // lee las preguntas desde preguntas.json
  getPreguntas(): Observable<Pregunta[]> {
    return this.http.get<Pregunta[]>(environment.preguntasUrl);
  }
}
