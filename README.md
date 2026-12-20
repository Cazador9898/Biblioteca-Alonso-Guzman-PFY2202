# getiomark | Lecturas para Todos

**Evaluación Final Transversal · Semana 9 · Desarrollo Frontend II (PFY2202)**

Proyecto de consulta para la biblioteca ficticia **Lecturas para Todos**, desarrollado a partir del entorno React/Vite y de las herramientas usadas en getiomark de las semanas 1 a 8. Para la evaluación final se ha sustituido la pantalla principal del módulo fitness por la biblioteca: el nuevo caso exige expresamente una interfaz **solo de lectura**, sin login ni operaciones de creación, edición o eliminación. Los proyectos anteriores se conservan en la entrega original de la Semana 8 proporcionada como referencia.

## Funcionalidades

- Inicio con resumen de títulos, usuarios, préstamos activos y copias disponibles.
- Catálogo con título, autor, ISBN, copias prestadas/disponibles y nombres de usuarios que mantienen préstamos vigentes.
- Filtro por género, búsqueda por título, autor o ISBN y límite de **10 libros por género**.
- Ficha de cada libro con fechas de préstamo y devolución y enlaces a los lectores.
- Ficha general de usuarios con títulos prestados; detalle del usuario y sus fechas de préstamo/devolución.
- React Router, Redux Toolkit, React-Redux, Tailwind CSS y componentes reutilizables.
- **REST mock real local**: GET `/api/generos`, `/api/libros`, `/api/resumen`.
- **GraphQL mock real local**: POST `/graphql` usando `graphql-js`.
- **GitHub Pages**: HashRouter + ruta base dinámica + Service Worker estático que responde a GET REST y POST GraphQL de demostración. Incluye respaldo desde el JSON local si el Service Worker no puede inicializarse.

## Requisitos del equipo

Node.js 20.19+ o 22+, npm y un navegador moderno. Para Cypress, las dependencias de sistema requeridas por Cypress según el sistema operativo.

## Instalación y ejecución local

```powershell
npm install
npm run dev
```

Abre http://localhost:5173/ . `npm run dev` inicia simultáneamente Vite y el backend de prueba Node (puerto 3001). En la pestaña **Network** del navegador podrás mostrar las consultas `GET /api/libros`, `GET /api/resumen` y `POST /graphql`.

Si solo necesitas Vite para ejecutar los E2E (los intercepta Cypress):

```powershell
npm run dev:web
```

## Pruebas y métricas

```powershell
npm run lint
npm run test:legacy
npm test
npm run build
```

- `npm test` ejecuta **Jest + React Testing Library + MSW** y genera `coverage/lcov-report/index.html`.
- La configuración exige porcentajes **estrictamente superiores al 70%** en *Statements*, *Functions* y *Lines*, calculados sobre los módulos de frontend de la biblioteca (`src/**`, salvo arranque `main.jsx` y configuración de entorno).
- La cobertura **real** solo se conoce después de ejecutar las pruebas. No confundas umbral configurado con cobertura efectivamente alcanzada.

Con Vite encendido en otra terminal:

```powershell
npm run test:e2e
```

Para ver Cypress de forma interactiva:

```powershell
npm run test:e2e:open
```

Los **10 casos E2E** cubren navegación, panel inicial, consulta de libros, filtros, búsqueda, detalle de libros, usuarios, fichas de lectores, errores y pantalla móvil. La matriz `ENTREGA_FINAL.md` identifica la cobertura **funcional** E2E. Este porcentaje de flujos no equivale a cobertura de código instrumentalizada.

## Publicación en GitHub Pages

Nombre sugerido del repositorio: `biblioteca-alonso-guzman-PFY2202`. El nombre puede ser diferente: al compilar en GitHub Actions se obtiene de `GITHUB_REPOSITORY` para configurar el `base` de Vite automáticamente.

1. Crear repositorio público y subir los archivos que están **dentro de la carpeta `getiomark`**, incluida `.github/workflows/deploy.yml`.
2. En GitHub, **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Hacer `git push` a `main` y comprobar los trabajos **quality** y **deploy** en la pestaña Actions.
4. La URL tendrá el formato `https://cazador9898.github.io/NOMBRE-REPOSITORIO/`.
5. Probar enlaces del catálogo, ficha y usuarios. Las rutas internas usan `#` para evitar errores 404.

**Importante:** GitHub Pages solo hospeda archivos estáticos. Por eso, allí la comunicación HTTP REST y GraphQL se simula mediante un Service Worker que intercepta GET/POST y devuelve JSON ficticio. En ejecución local, Node ejecuta un verdadero esquema GraphQL mock con `graphql-js`. Para el video muestra esta diferencia y demuestra las integraciones locales con la pestaña Network.

## Estructura

```text
getiomark/
├── src/                  # React, Redux, componentes, páginas, reglas y servicios
├── server/               # Mock REST + graphql-js y dataset
├── public/               # Mock estático, Service Worker y favicon
├── tests/                # Pruebas node:test, Jest, React Testing Library y MSW
├── cypress/              # Pruebas E2E y fixtures
├── scripts/              # Desarrollo, compilación y validación para Pages
├── .github/workflows/    # Pruebas CI y despliegue GitHub Pages
├── ENTREGA_FINAL.md
├── GUION_VIDEO_KALTURA.md
└── EVIDENCIAS_AVA.md
```

## Datos y privacidad

Todos los títulos, usuarios, ISBN, correos y préstamos son **ficticios** y se usan exclusivamente para demostración. La aplicación no almacena información personal real. No hay login ni botones de administración.

## Entrega final

Consulta `ENTREGA_FINAL.md`, `GUION_VIDEO_KALTURA.md` y `EVIDENCIAS_AVA.md`. El video y las capturas deben grabarse con el proyecto en funcionamiento en el equipo del estudiante. El documento original contiene una referencia a “Semana1” para el nombre del HTML en la sección de entrega, aunque corresponde a la EFT de Semana 9: conviene confirmarlo con el docente.
