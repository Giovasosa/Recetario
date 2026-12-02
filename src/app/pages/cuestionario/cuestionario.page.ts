import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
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
  // mientras sea true, muestro el spinner
  cargando = true;
  // si falla la lectura del JSON, muestro un mensaje de error
  error = false;

    // cdr: para avisarle a Angular que redibuje la pantalla
  constructor(
    private cuestionarioService: CuestionarioService,
    private cdr: ChangeDetectorRef
  ) { }
  

  ngOnInit() {
    // leo las preguntas del JSON
    this.cuestionarioService.getPreguntas().subscribe({
      // llegaron: las mezclo al azar y saco el spinner
      next: (preguntas) => {
        this.preguntas = this.mezclar(preguntas);
        this.cargando = false;
         this.cdr.markForCheck();
      },
      // falló la carga: saco el spinner y muestro el error
      error: () => {
        this.cargando = false;
        this.error = true;
        this.cdr.markForCheck();
      },
    });
  }
  // Devuelve una lista mezclada al azar
  mezclar(lista: Pregunta[]): Pregunta[] {
    return [...lista].sort(() => Math.random() - 0.5);
  }


  get preguntaActual(): Pregunta | undefined {
    return this.preguntas[this.indiceActual];
  }

  // Progreso de 0 a 1 que usa la barra
  get progreso(): number {
    return (this.indiceActual + 1) / this.preguntas.length;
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
    this.preguntas = this.mezclar(this.preguntas); //cada intento mezcla las preguntas
  }
}
