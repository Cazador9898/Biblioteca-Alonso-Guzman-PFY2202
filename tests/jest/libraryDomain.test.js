import data from '../../server/data/biblioteca.json';
import {activeLoans,listBooks,limitByGenre,getBook,getUser,listUsers,summary} from '../../src/domain/library.js';
describe('Modelo de la biblioteca',()=>{
 test('calcula copias, usuarios y préstamos relacionados',()=>{
  const books=listBooks(data);expect(books).toHaveLength(data.libros.length);
  expect(books[0].copiasPrestadas).toBe(2);
  expect(books[0].copiasDisponibles+books[0].copiasPrestadas).toBe(books[0].copiasTotales);
  expect(books[0].prestatarios).toHaveLength(2);
  expect(activeLoans(data,'lib-001')).toHaveLength(2);
  expect(activeLoans(data)).toHaveLength(data.prestamos.length);
 });
 test('filtra género y búsqueda ignorando mayúsculas',()=>{
  expect(listBooks(data,'Misterio').every(b=>b.genero==='Misterio')).toBe(true);
  expect(listBooks(data,'Todos','LA CASA')).toHaveLength(1);
  expect(listBooks(data,'Fantasía','sin coincidencias')).toHaveLength(0);
  expect(listBooks(data,'','978-956-1001')).toHaveLength(1);
 });
 test('limita 10 libros por género sin mutar los originales',()=>{
  const fixture=Array.from({length:14},(_,i)=>({genero:i<12?'Misterio':'Fantasía',id:i}));
  expect(limitByGenre(fixture,10)).toHaveLength(12);
  expect(fixture).toHaveLength(14);
 });
 test('devuelve detalle de libro/usuario y respeta ids inexistentes',()=>{
  expect(getBook(data,'lib-001').prestamosActivos[0].usuario.nombre).toBe('Ana González');
  expect(getBook(data,'no-existe')).toBeNull();
  expect(getUser(data,'usr-001').prestamosActivos.length).toBeGreaterThan(0);
  expect(getUser(data,'no-existe')).toBeNull();
  expect(listUsers(data)).toHaveLength(data.usuarios.length);
 });
 test('construye las estadísticas correctas',()=>{
  const r=summary(data);expect(r.titulos).toBe(37);expect(r.generos).toBe(6);
  expect(r.prestamosActivos).toBe(data.prestamos.length);
  expect(r.copiasDisponibles).toBeGreaterThan(0);
 });
});
