/** Simula REST + GraphQL en Cypress sin iniciar el backend Node. */
Cypress.Commands.add('mockLibrary',()=>{
 cy.fixture('biblioteca').then(data=>{
  const loansFor=id=>data.prestamos.filter(p=>p.estado==='activo'&&(!id||p.libroId===id));
  const books=data.libros.map(b=>{const ps=loansFor(b.id);return {...b,copiasPrestadas:ps.length,copiasDisponibles:b.copiasTotales-ps.length,prestatarios:ps.map(p=>({...data.usuarios.find(u=>u.id===p.usuarioId),fechaPrestamo:p.fechaPrestamo,fechaDevolucion:p.fechaDevolucion}))};});
  const users=data.usuarios.map(u=>({...u,prestamosActivos:loansFor().filter(p=>p.usuarioId===u.id).map(p=>({...p,libro:data.libros.find(b=>b.id===p.libroId)}))}));
  const bookDetail=id=>{const book=books.find(b=>b.id===id);return book?{...book,prestamosActivos:loansFor(id).map(p=>({...p,usuario:data.usuarios.find(u=>u.id===p.usuarioId)}))}:null;};
  const totals={titulos:books.length,copiasDisponibles:books.reduce((s,b)=>s+b.copiasDisponibles,0),prestamosActivos:loansFor().length,usuarios:users.length,generos:data.generos.length};
  cy.intercept('GET','**/api/libros*',{data:books}).as('books');
  cy.intercept('GET','**/api/generos',{data:data.generos}).as('genres');
  cy.intercept('GET','**/api/resumen',{data:totals}).as('stats');
  cy.intercept('POST','**/graphql',req=>{
   const {query,variables}=req.body||{};
   if(/\busuarios\s*\{/.test(query))return req.reply({data:{usuarios:users}});
   if(/\busuario\s*\(/.test(query))return req.reply({data:{usuario:users.find(u=>u.id===variables?.id)||null}});
   if(/\blibro\s*\(/.test(query))return req.reply({data:{libro:bookDetail(variables?.id)}});
   req.reply({errors:[{message:'Consulta desconocida'}]});
  }).as('graphql');
 });
});
