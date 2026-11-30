import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Pregunta } from '../models/pregunta.model';

// Preguntas de prueba
const PREGUNTAS_MOCK: Pregunta[] = [
  {
    id: 1,
    texto: '¿Cuántas porciones rinde el Flan casero?',
    opciones: ['4', '6', '8', '10'],
    respuestaCorrecta: 2,
  },
  {
    id: 2,
    texto: '¿A qué categoría pertenece la Ensalada César?',
    opciones: ['Carnes', 'Ensaladas', 'Postres', 'Vegetariano'],
    respuestaCorrecta: 1,
  },
  {
    id: 3,
    texto: '¿Cuánto tiempo de preparación tiene el Risotto de hongos?',
    opciones: ['20 min', '40 min', '60 min', '90 min'],
    respuestaCorrecta: 1,
  },
  {
    id: 4,
    texto: '¿Cuál de estos ingredientes NO lleva la Tarta de verduras?',
    opciones: ['Acelga', 'Cebolla', 'Huevo', 'Jamón cocido'],
    respuestaCorrecta: 3,
  },
  {
    id: 5,
    texto: 'De estas recetas, ¿cuál es la más rápida de preparar?',
    opciones: ['Milanesas a la napolitana', 'Ensalada César', 'Flan casero', 'Risotto de hongos'],
    respuestaCorrecta: 1,
  },
];

// 'root' = un solo service para toda la app, igual que RecetasService
@Injectable({ providedIn: 'root' })
export class CuestionarioService {
  // Devuelve un Observable
  getPreguntas(): Observable<Pregunta[]> {
    return of(PREGUNTAS_MOCK);
  }
}
