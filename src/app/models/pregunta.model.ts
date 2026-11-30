// Estructura de cada pregunta del cuestionario
export interface Pregunta {
  id: number;
  texto: string;
  opciones: string[];
  respuestaCorrecta: number;
}
