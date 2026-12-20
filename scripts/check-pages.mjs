import {existsSync,readFileSync} from 'node:fs';
const repo=process.env.GITHUB_REPOSITORY?.split('/')[1]||'biblioteca-alonso-guzman-PFY2202';
for(const path of ['index.html','favicon.svg','mock/biblioteca.json','graphql-worker.js']) {
 if(!existsSync(new URL('../dist/'+path,import.meta.url))) throw new Error('No se generó '+path);
}
const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
if(!html.includes('/'+repo+'/assets/')) throw new Error('Ruta base de Vite incorrecta para '+repo);
const data=JSON.parse(readFileSync(new URL('../dist/mock/biblioteca.json',import.meta.url),'utf8'));
if(!data.libros?.length||!data.usuarios?.length||!data.prestamos?.length) throw new Error('Faltan datos públicos del mock');
console.log('Páginas listas: '+repo+' / libros: '+data.libros.length);
