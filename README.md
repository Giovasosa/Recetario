# Recetario

Aplicación móvil desarrollada con **Ionic**, **Angular** y **Capacitor** como proyecto académico. Permite consultar un catálogo de recetas, filtrarlas por categoría, marcarlas como favoritas y poner a prueba lo aprendido con un cuestionario.

## Características principales

- **Recetas:** catálogo en tarjetas con foto, categoría, descripción, tiempo de preparación y porciones.
- **Filtro por categoría:** desde la pestaña Categorías o con el chip de filtro en Recetas, que se puede limpiar.
- **Categorías:** lista de categorías con la cantidad de recetas de cada una (`ion-badge`).
- **Favoritos:** marcar y desmarcar recetas con el corazón; la pestaña muestra un mensaje cuando la lista está vacía.
- **Cuestionario:** preguntas de opción múltiple en orden aleatorio, con barra de progreso, respuesta correcta/incorrecta en colores, puntaje final y opción de reintentar.
- **Estados de carga y error:** `ion-spinner` mientras se leen los datos y mensaje si la carga falla.

## Tecnologías utilizadas

| Tecnología | Versión |
|---|---|
| Angular | 22.2.4 |
| Angular CLI | 22.2.5 |
| Ionic Angular | 9.0.10 |
| Capacitor | 8.6.0 |
| TypeScript | 6.0.3 |
| Node.js | 26.13.0 |
| npm | 11.20.0 |

## Fuente de datos

Los datos están en archivos JSON locales dentro de `src/assets/data/`:

- `recetas.json`: catálogo de recetas, leído por `RecetasService` con `HttpClient`.
- `preguntas.json`: preguntas del cuestionario, leídas por `CuestionarioService` con `HttpClient`.

Las rutas de los JSON están definidas en `src/environments/environment.ts`. Las fotos de las recetas son de [TheMealDB](https://www.themealdb.com).

## Estructura del proyecto

```text
Recetario/
├── docs/capturas/          # Capturas de pantalla de la app
├── src/
│   ├── app/
│   │   ├── models/         # Interfaces Receta y Pregunta
│   │   ├── services/       # RecetasService y CuestionarioService
│   │   ├── pages/          # recetas, categorias, favoritos, cuestionario
│   │   └── tabs/           # Barra de pestañas y sus rutas
│   ├── assets/data/        # recetas.json y preguntas.json
│   └── environments/       # Rutas de los JSON
├── IA.md
├── capacitor.config.ts
├── package.json
└── README.md
```

## Requisitos previos

- [Node.js](https://nodejs.org) y npm
- Ionic CLI: `npm install -g @ionic/cli`
- Un editor de código, por ejemplo Visual Studio Code

## Instalación y ejecución

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/Giovasosa/Recetario.git
   ```

2. Entrar a la carpeta:

   ```bash
   cd Recetario
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Levantar la aplicación:

   ```bash
   ionic serve
   ```

   Si `ionic serve` no funciona, usar `npx ng serve --port 8100 --open`. La app se abre en `http://localhost:8100`.

## Compilación

```bash
npm run build
```

Genera la versión web en la carpeta `www/`.

## Capturas de pantalla

| Recetas | Categorías | Favoritos | Cuestionario |
|---|---|---|---|
| ![Recetas](docs/capturas/recetas.png) | ![Categorías](docs/capturas/categorias.png) | ![Favoritos](docs/capturas/favoritos.png) | ![Cuestionario](docs/capturas/cuestionario.png) |

## Documentación

- [IA.md](IA.md): uso de herramientas de inteligencia artificial durante el desarrollo.
- `docs/capturas/`: capturas de las cuatro pestañas.

## Autor

**Giovanni Sosa** — proyecto individual.