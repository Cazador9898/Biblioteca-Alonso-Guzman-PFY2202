# Guion de presentación para Kaltura · Semana 9

Duración sugerida: ajustar a las indicaciones de tu docente. Graba tu pantalla con **Kaltura**; usa esta secuencia de demostración como apoyo.

## 1. Presentación del sistema

«Mi proyecto se llama getiomark, implementado para el caso de la biblioteca Lecturas para Todos, de la evaluación final de Desarrollo Frontend II. Permite consultar libros, usuarios y préstamos sin iniciar sesión ni modificar los registros.»

Abre `http://localhost:5173/` y explica los indicadores de títulos, copias disponibles, usuarios y préstamos activos.

## 2. Navegación, filtrado y datos de libros

Desde **Libros** demuestra la búsqueda de un libro, filtra por **Misterio** y vuelve a **Todos los géneros**. Muestra que hay como máximo diez libros de cada género, y las copias disponibles y prestadas, los datos del libro y los nombres de quienes mantienen préstamos.

## 3. Detalle y lectores

Abre **La casa del faro**. Muestra título, autor, ISBN, fechas de préstamo y devolución y lectores. Accede a **Lectores y préstamos** y abre la ficha de Ana González para mostrar los libros y fechas.

## 4. Código y tecnologías

En Visual Studio Code muestra:

- `src/App.jsx`: rutas con React Router.
- `src/store/librarySlice.js`: Redux para filtros, datos y solicitudes.
- `src/components/Ui.jsx` y `src/styles.css`: componentes reutilizables y Tailwind CSS.
- `server/mock-api.mjs`: GET REST para libros, géneros y estadísticas.
- `server/graphql.mjs`: esquema y resolvers GraphQL para libro y usuario.
- `server/data/biblioteca.json`: datos ficticios, sin registros reales.

## 5. Demostración de REST y GraphQL

Ejecuta `npm run dev` (con backend local), abre herramientas de desarrollador del navegador, pestaña **Network**. Recarga el catálogo y enseña la petición GET `/api/libros`. Después entra al detalle y muestra POST `/graphql` y su respuesta con las fechas y el lector. Aclara que los datos son simulados.

## 6. Pruebas

En la terminal enseña:

```powershell
npm run lint
npm run test:legacy
npm test
```

Abre `coverage/lcov-report/index.html` para presentar los porcentajes **reales** de Jest. Luego en otra terminal inicia `npm run dev:web` y ejecuta `npm run test:e2e` para enseñar los escenarios Cypress. No afirmes porcentajes que no se hayan obtenido.

## 7. GitHub Pages y cierre

Entra a tu repositorio público, enseña el README y la ejecución exitosa del trabajo **deploy** en Actions. Abre la URL publicada, visita libros y usuarios y aclara que GitHub Pages usa un Service Worker con respuestas mock REST/GraphQL por ser un hosting estático.

**Antes de publicar el video:** comprueba que la URL abra desde una ventana de incógnito, que funcionen los enlaces internos y que el proyecto no muestre errores en consola.
