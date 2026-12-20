/** Backend de prueba para evaluación, REST + GraphQL, sin escritura ni persistencia. */
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {listBooks,limitByGenre,summary} from '../src/domain/library.js';
const data=JSON.parse(readFileSync(new URL('./data/biblioteca.json',import.meta.url),'utf8'));
const headers={'Content-Type':'application/json; charset=utf-8','Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Cache-Control':'no-store'};
function reply(res,status,payload){res.writeHead(status,headers);res.end(JSON.stringify(payload));}
async function readBody(req){let input='';for await(const chunk of req){input+=chunk;if(input.length>65536)throw Object.assign(new Error('Solicitud demasiado grande'),{status:413});}try{return JSON.parse(input);}catch{throw Object.assign(new Error('JSON no válido'),{status:400});}}
export function createMockApiServer(){return createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');const path=url.pathname;
  if(req.method==='OPTIONS'){res.writeHead(204,headers);res.end();return;}
  if(path==='/graphql'){
   if(req.method!=='POST'){reply(res,405,{errors:[{message:'GraphQL requiere POST'}]});return;}
   const body=await readBody(req);
   if(typeof body?.query!=='string'||!body.query.trim()){reply(res,400,{errors:[{message:'Falta query'}]});return;}
   const {executeLibraryQuery}=await import('./graphql.mjs');
   const result=await executeLibraryQuery(data,body);
   reply(res,result.errors&&!result.data?400:200,result);return;
  }
  if(req.method!=='GET'){reply(res,405,{error:'Solo consultas. Operación no permitida.'});return;}
  if(path==='/api/salud'){reply(res,200,{estado:'activo',nombre:'Lecturas para Todos',modelo:'mock REST y GraphQL'});return;}
  if(path==='/api/generos'){reply(res,200,{data:data.generos});return;}
  if(path==='/api/resumen'){reply(res,200,{data:summary(data)});return;}
  if(path==='/api/libros'){
   const genre=url.searchParams.get('genero')||'';const q=url.searchParams.get('q')||'';
   const all=listBooks(data,genre,q);const result=limitByGenre(all,10);
   reply(res,200,{data:result,total:all.length,maximoPorGenero:10});return;
  }
  reply(res,404,{error:'Recurso no encontrado'});
 }catch(e){reply(res,e.status||500,{error:e.status?e.message:'Error del servidor mock'});}
});}
const self=process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url);
if(self){const port=Number(process.env.MOCK_API_PORT||3001);createMockApiServer().listen(port,'127.0.0.1',()=>{console.log(`REST: http://127.0.0.1:${port}/api/libros`);console.log(`GraphQL: http://127.0.0.1:${port}/graphql`);});}
