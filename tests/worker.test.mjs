import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const data=JSON.parse(readFileSync(new URL('../public/mock/biblioteca.json',import.meta.url),'utf8'));
const code=readFileSync(new URL('../public/graphql-worker.js',import.meta.url),'utf8');
const scope='https://demo.github.io/biblioteca-alonso-guzman-PFY2202/';
const listeners={};
const self={registration:{scope},clients:{claim:async()=>{}},skipWaiting:async()=>{},addEventListener:(name,callback)=>{listeners[name]=callback;},location:{origin:'https://demo.github.io'}};
runInNewContext(code,{self,URL,Response,Request,console,fetch:async(url)=>{
 assert.equal(String(url),scope+'mock/biblioteca.json');
 return new Response(JSON.stringify(data),{status:200,headers:{'Content-Type':'application/json'}});
}});
async function call(path,options={}){
 let answer;const request=new Request(scope+path,options);
 listeners.fetch({request,respondWith:promise=>{answer=promise;}});
 assert.ok(answer,'el SW debe interceptar la petición '+path);
 const response=await answer;
 return {status:response.status,body:await response.json()};
}
test('GitHub Pages: REST devuelve libros y géneros usando SW',async()=>{
 const r=await call('api/libros');assert.equal(r.status,200);assert.equal(r.body.data.length,37);
 const g=await call('api/generos');assert.equal(g.body.data.length,6);
});
test('GitHub Pages: GraphQL vía POST devuelve lector y libro',async()=>{
 const r=await call('graphql',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query:'query Libro($id:ID!){ libro(id:$id){ titulo } }',variables:{id:'lib-001'}})});
 assert.equal(r.status,200);assert.equal(r.body.data.libro.titulo,'La casa del faro');
 const u=await call('graphql',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query:'query { usuarios { nombre } }'})});
 assert.equal(u.body.data.usuarios.length,12);
});
