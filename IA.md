# Uso de Inteligencia Artificial – Recetario

## 1. Herramienta utilizada

Durante el desarrollo del proyecto Recetario se utilizó Claude Code, de Anthropic, como herramienta de apoyo desde la terminal dentro del proyecto. Se usó para aprender, resolver dudas, recibir guía paso a paso en la implementación y revisar los cambios antes de cada commit.

## 2. Objetivo del uso de IA

La inteligencia artificial se utilizó como complemento del trabajo de desarrollo, principalmente para:

- entender conceptos de Angular e Ionic (servicios, inyección de dependencias, `HttpClient`, observables, componentes de Ionic).
- resolver errores durante la ejecución de la aplicación.
- revisar el código y armar la documentación del proyecto.

## 3. Partes del proyecto en las que se utilizó IA

La IA se utilizó como guía en las siguientes partes:

- Datos y servicios: `RecetasService` y `CuestionarioService`, y la migración de los datos a archivos JSON locales leídos con `HttpClient`.
- Cuestionario: modelo `Pregunta`, orden aleatorio de las preguntas, barra de progreso y puntaje.
- Estados de carga: `ion-spinner` y mensajes de error en las cuatro pestañas.
- Corrección de errores: el Cuestionario quedaba cargando indefinidamente porque la aplicación no usa `zone.js`; se resolvió con `ChangeDetectorRef.markForCheck()`.

## 4. Ejemplos de consultas realizadas

Algunas de las consultas realizadas fueron:

- ¿Cómo leer las recetas desde un archivo JSON local usando un servicio y `HttpClient`?
- ¿Por qué la pestaña Cuestionario se queda cargando y no muestra las preguntas? 
- ¿Cómo solucionar errores de compilación y verificar que el proyecto funcione correctamente?

## 5. Revisión y participación del desarrollador

Las respuestas de la IA se utilizaron como guía. El código lo escribí yo, agregándole comentarios propios, probándolo en el navegador y revisándolo con `git diff` antes de cada commit.

Cada cambio se aplicó y se subió por separado al repositorio, lo que permite seguir en el historial de commits cómo se fue construyendo la aplicación. Las decisiones sobre qué funcionalidades incluir y cómo presentarlas fueron tomadas por el desarrollador.

## 6. Conclusión

Claude Code fue una herramienta de apoyo para aprender y avanzar paso a paso en el desarrollo del Recetario. La IA complementó el trabajo, sin reemplazar la escritura del código, la revisión ni las pruebas realizadas durante el desarrollo.