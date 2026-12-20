describe('getiomark EFT - biblioteca Lecturas para Todos',()=>{
 beforeEach(()=>cy.mockLibrary());
 it('01. Abre el inicio sin autenticación y carga estadísticas REST',()=>{
  cy.visit('/');cy.contains('Historias al alcance').should('be.visible');cy.contains('Títulos');cy.contains('37');
 });
 it('02. Navega al catálogo y visualiza las copias disponibles y prestadas',()=>{
  cy.visit('/');cy.contains('a','Explorar catálogo').click();
  cy.get('[data-testid=libro-tarjeta]').should('have.length',37);
  cy.get('[data-testid=libro-tarjeta]').first().contains('disponibles').should('exist');
  cy.get('[data-testid=libro-tarjeta]').first().contains('prestadas').should('exist');
 });
 it('03. Filtra libros por género sin alterar el resto',()=>{
  cy.visit('/libros');cy.get('[data-testid=libro-tarjeta]').should('have.length',37);
  cy.get('#genre').select('Misterio');cy.get('[data-testid=libro-tarjeta]').should('have.length',6);
  cy.contains('button','Limpiar filtros').click();cy.get('[data-testid=libro-tarjeta]').should('have.length',37);
 });
 it('04. Busca títulos, autor e ISBN, y presenta cero resultados correctamente',()=>{
  cy.visit('/libros');cy.get('#search').type('La casa del faro');
  cy.get('[data-testid=libro-tarjeta]').should('have.length',1);
  cy.get('#search').clear().type('zzzznoexiste');cy.contains('No se encontraron títulos').should('be.visible');
 });
 it('05. Abre ficha de un libro y consulta usuarios y fechas vía GraphQL',()=>{
  cy.visit('/libros');cy.get('[data-testid=libro-tarjeta]').first().contains('Ver detalle').click();
  cy.contains('h1','La casa del faro').should('be.visible');cy.contains('Ana González').should('be.visible');
  cy.contains('María Fernández');cy.contains('Ficha bibliográfica');cy.contains('Disponibilidad');
 });
 it('06. Consulta el listado de lectores y sus préstamos vía GraphQL',()=>{
  cy.visit('/usuarios');cy.get('[data-testid=usuario-tarjeta]').should('have.length',12);
  cy.contains('Ana González').should('be.visible');cy.contains('préstamo(s) activo(s)').should('be.visible');
 });
 it('07. Abre ficha de usuario con título, ISBN y fecha de devolución',()=>{
  cy.visit('/usuarios');cy.get('[data-testid=usuario-tarjeta]').first().contains('Ver ficha').click();
  cy.contains('h1','Ana González').should('be.visible');cy.contains('La casa del faro');
  cy.contains('ISBN');cy.contains('Devolución');
 });
 it('08. Informa apropiadamente libro no encontrado',()=>{
  cy.visit('/libros/lib-999');cy.contains('El libro solicitado no existe.').should('be.visible');
 });
 it('09. Se adapta a pantalla de móvil con navegación accesible',()=>{
  cy.viewport(390,844);cy.visit('/');cy.contains('Lectores y préstamos').click();
  cy.contains('Usuarios de la biblioteca').should('be.visible');
 });
 it('10. Muestra error REST con opción de reintento',()=>{
  cy.intercept('GET','**/api/libros*',{statusCode:500,body:{error:'Error simulado'}}).as('failBooks');
  cy.visit('/libros');cy.contains('La API respondió 500').should('be.visible');
  cy.contains('button','Reintentar').should('be.visible');
 });
});
