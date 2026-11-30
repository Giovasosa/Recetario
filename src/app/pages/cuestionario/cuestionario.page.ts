import { Component, OnInit } from '@angular/core';
import { Pregunta } from '../../models/pregunta.model';
import { CuestionarioService } from '../../services/cuestionario.service';

@Component({
  selector: 'app-cuestionario',
  templateUrl: './cuestionario.page.html',
  styleUrls: ['./cuestionario.page.scss'],
  standalone: false,
})
export class CuestionarioPage implements OnInit {
  // Estado del cuestionario
  preguntas: Pregunta[] = [];
  indiceActual = 0;
  opcionSeleccionada: number | null = null;
  puntaje = 0;
  finalizado = false;

  constructor(private cuestionarioService: CuestionarioService) {}

  ngOnInit() {
    this.cuestionarioService.getPreguntas().subscribe((preguntas) => {
      this.preguntas = preguntas;
    });
  }


  get preguntaActual(): Pregunta | undefined {
    return this.preguntas[this.indiceActual];
  }

  seleccionarOpcion(indice: number) {
    // una vez elegida no se puede cambiar
    if (this.opcionSeleccionada !== null) return;
    this.opcionSeleccionada = indice;
    if (indice === this.preguntaActual?.respuestaCorrecta) {
      this.puntaje++;
    }
  }
// Avanza a la próxima pregunta
  siguientePregunta() {
    if (this.indiceActual < this.preguntas.length - 1) {
      this.indiceActual++;
      this.opcionSeleccionada = null;
    } else {
      this.finalizado = true;
    }
  }
// Vuelve todo a cero 
  reiniciar() {
    this.indiceActual = 0;
    this.opcionSeleccionada = null;
    this.puntaje = 0;
    this.finalizado = false;
  }
}
