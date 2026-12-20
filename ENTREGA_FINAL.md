# Evidencia técnica · Evaluación Final Transversal (PFY2202)

**Alumno:** Alonso Guzmán  
**Proyecto:** getiomark | Lecturas para Todos  
**Caso:** Sistema de consulta de libros, usuarios y préstamos.

## Cumplimiento de requisitos del caso

| Requisito | Implementación | Dónde demostrarlo |
|---|---|---|
| Ver usuarios junto a libros prestados y fechas | GraphQL mock `usuarios` y `usuario(id)`; fichas de lectores | `/usuarios` y `/usuarios/:id` |
| Libro: título, autor, ISBN | Datos REST y fichas GraphQL | `/libros` y `/libros/:id` |
| Género, máximo 10 títulos por género | Filtro en React Redux y límite en API REST | `/libros`, `src/domain/library.js` |
| Copias prestadas y disponibles | Datos derivados de préstamos activos | Tarjetas y detalle de libros |
| Usuario con copia prestada | Listado de prestatarios en cada tarjeta y ficha | `/libros` |
| Sin login, solo listados | Rutas públicas, sin POST de escritura | Todo el sitio |
| REST mock | Node GET `/api/libros`, `/api/generos`, `/api/resumen` | Network y `server/mock-api.mjs` |
| GraphQL mock | Node POST `/graphql`, `graphql-js` con consultas parametrizadas | Network y `server/graphql.mjs` |
| React Router y React Redux | `App.jsx`, `librarySlice.js`, `store/index.js` | Navegación y filtros |
| Tailwind CSS | `src/styles.css` y `tailwind.config.cjs` | Diseño responsivo |
| Jest + RTL + MSW | `tests/jest` y `jest.config.cjs` | `npm test` |
| Cypress E2E | `cypress/e2e/biblioteca.cy.js` | `npm run test:e2e` |
| GitHub Pages | `deploy.yml`, `HashRouter`, `graphql-worker.js` | URL pública tras publicar |

## Matriz de cobertura funcional E2E

**Flujos principales definidos:** (1) acceder sin login; (2) ver panel de datos REST; (3) listar títulos con disponibilidad; (4) filtrar por género; (5) buscar; (6) consultar ficha de libro GraphQL; (7) listar usuarios y préstamos; (8) consultar ficha de usuario. Los diez escenarios Cypress prueban estos ocho flujos y agregan validación de pantalla móvil y errores REST. **Cobertura funcional definida: 8/8 flujos (100%)** cuando las diez pruebas realmente se ejecutan y aprueban. Esta cifra no es cobertura de código E2E, sino cobertura de la matriz de requisitos. La ejecución real está pendiente de verificar en el equipo del estudiante.

## Cobertura de unitarias

El archivo `jest.config.cjs` define mínimos **70,01%** de `statements`, `functions` y `lines`. Consulta `coverage/lcov-report/index.html` tras ejecutar `npm test` y anota los resultados obtenidos:

| Métrica | Umbral | Resultado de la ejecución |
|---|---:|---|
| Statements | >70% | Completar con informe de Jest |
| Functions | >70% | Completar con informe de Jest |
| Lines | >70% | Completar con informe de Jest |

**Advertencia de verificación:** un umbral configurado no garantiza que el proyecto lo alcance. El resultado debe salir de una ejecución real. Jest debe salir con código 0.

## Validaciones recomendadas antes de grabar y entregar

```powershell
npm install
npm run lint
npm run test:legacy
npm test
npm run build
npm run build:pages
npm run check:pages
```

Para los E2E, iniciar `npm run dev:web` en una terminal y `npm run test:e2e` en otra.

## Nota importante: presentación y entrega

La pauta también exige video Kaltura, archivo comprimido con código fuente, capturas del funcionamiento y URL pública de GitHub. No se han generado un video real ni capturas ficticias: deben obtenerse desde la ejecución efectiva del sistema.
