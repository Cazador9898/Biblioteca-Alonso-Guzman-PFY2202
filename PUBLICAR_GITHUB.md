# Subir esta entrega a un repositorio nuevo y habilitar GitHub Pages

Usa un repositorio público **nuevo** para la evaluación final; así no pierdes el código de getiomark Fit de la Semana 8. Nombre sugerido: `biblioteca-alonso-guzman-PFY2202` (GitHub no obliga ese nombre y la EFT tampoco define un patrón específico).

1. Crea el repositorio público desde la cuenta `Cazador9898`. Si es nuevo, elige inicialmente **sin README** para evitar conflictos con la subida local.
2. Abre **PowerShell** dentro de la carpeta `getiomark` que contiene `package.json` y `.github`.
3. Ejecuta:

```powershell
git init
git add -A
git commit -m "EFT Semana 9 - Biblioteca Lecturas para Todos"
git branch -M main
git remote add origin https://github.com/Cazador9898/biblioteca-alonso-guzman-PFY2202.git
git push -u origin main
```

Si creaste el repositorio con otro nombre, sustituye el nombre en la URL de `git remote add origin`.

Si la carpeta ya tiene `.git` de otro proyecto, NO hagas `git init` ni borres `.git`: clona el nuevo repositorio en una carpeta separada y copia allí los contenidos de esta entrega excepto `node_modules`, `dist`, `coverage` y `.git`; después ejecuta `git add -A`, `git commit` y `git push` desde la carpeta clonada.

4. En GitHub → **Settings → Pages → Build and deployment**, selecciona **GitHub Actions**.
5. En **Actions**, revisa que el trabajo `Compilar y publicar GitHub Pages` termine en verde. El trabajo de calidad independiente valida las pruebas: debe terminar en verde antes de entregar.
6. La URL pública prevista para el nombre sugerido es:

   `https://cazador9898.github.io/biblioteca-alonso-guzman-PFY2202/`

7. Abre la URL, navega a libros y usuarios y comprueba el detalle. Si aparece una página en blanco, abre F12 → Console/Network y revisa la compilación en Actions y que el archivo `graphql-worker.js` exista en la raíz del sitio publicado.

En un navegador compatible, la versión Pages ejecuta un Service Worker que devuelve respuestas REST (`GET /api/...`) y GraphQL (`POST /graphql`) simuladas. El modo local utiliza Node y `graphql-js`. El código detecta errores de inicialización del Service Worker y ofrece un respaldo de lectura desde el JSON estático para no perder la navegación.
