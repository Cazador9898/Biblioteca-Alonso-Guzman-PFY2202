/* Backend mock de navegador para GitHub Pages.
 * Atiende GET /api/* y POST /graphql mediante Service Worker (misma origin y scope).
 * El backend Node local usa graphql-js; esta versión simula las respuestas esperadas.
 */
self.addEventListener('install',event=>{event.waitUntil(self.skipWaiting());});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim());});
function json(value,status=200){return new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});}
function loans(data,id=null){return data.prestamos.filter(p=>p.estado==='activo'&&(!id||p.libroId===id));}
function bookList(data,genre='',term=''){
 const q=term.trim().toLocaleLowerCase('es');
 const books=data.libros.filter(b=>(!genre||genre==='Todos'||b.genero===genre)&&(!q||`${b.titulo} ${b.autor} ${b.isbn}`.toLocaleLowerCase('es').includes(q)));
 const counts={};return books.map(b=>{const ls=loans(data,b.id);return {...b,copiasPrestadas:ls.length,copiasDisponibles:Math.max(0,b.copiasTotales-ls.length),prestatarios:ls.map(p=>({...data.usuarios.find(u=>u.id===p.usuarioId),fechaPrestamo:p.fechaPrestamo,fechaDevolucion:p.fechaDevolucion}))};}).filter(b=>{counts[b.genero]=(counts[b.genero]||0)+1;return counts[b.genero]<=10;});
}
function userList(data){return data.usuarios.map(u=>({...u,prestamosActivos:data.prestamos.filter(p=>p.usuarioId===u.id&&p.estado==='activo').map(p=>({...p,libro:data.libros.find(b=>b.id===p.libroId)||null}))}));}
function bookDetail(data,id){const book=bookList(data).find(b=>b.id===id);return book?{...book,prestamosActivos:loans(data,id).map(p=>({...p,usuario:data.usuarios.find(u=>u.id===p.usuarioId)||null}))}:null;}
async function respond(req,relative){
 try{
  const response=await fetch(new URL('mock/biblioteca.json',self.registration.scope));
  if(!response.ok)return json({error:'Datos de demostración no disponibles'},503);
  const data=await response.json();const url=new URL(req.url);
  if(relative==='api/libros'&&req.method==='GET')return json({data:bookList(data,url.searchParams.get('genero')||'',url.searchParams.get('q')||'')});
  if(relative==='api/generos'&&req.method==='GET')return json({data:data.generos});
  if(relative==='api/resumen'&&req.method==='GET'){
   const items=bookList(data);return json({data:{titulos:items.length,usuarios:data.usuarios.length,prestamosActivos:loans(data).length,copiasDisponibles:items.reduce((s,b)=>s+b.copiasDisponibles,0),generos:data.generos.length}});
  }
  if(relative==='graphql'){
   if(req.method!=='POST')return json({errors:[{message:'GraphQL requiere POST'}]},405);
   const {query,variables}=await req.json();if(typeof query!=='string')return json({errors:[{message:'Falta query'}]},400);
   const id=variables?.id;
   if(/\busuarios\s*\{/.test(query))return json({data:{usuarios:userList(data)}});
   if(/\busuario\s*\(/.test(query))return json({data:{usuario:userList(data).find(u=>u.id===id)||null}});
   if(/\blibro\s*\(/.test(query))return json({data:{libro:bookDetail(data,id)}});
   return json({errors:[{message:'Consulta GraphQL no contemplada en el mock'}]},400);
  }
  return json({error:'Ruta inexistente'},404);
 }catch(error){return json({error:error.message},500);}
}
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);const scope=new URL(self.registration.scope);
 if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 const relative=url.pathname.slice(scope.pathname.length);
 if(relative.startsWith('api/')||relative==='graphql')event.respondWith(respond(event.request,relative));
});
