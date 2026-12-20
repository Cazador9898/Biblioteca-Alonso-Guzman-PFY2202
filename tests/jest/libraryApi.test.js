import {rest} from 'msw';
import {server} from './mocks/server.js';
import {fetchBooks,fetchGenres,fetchSummary,fetchBookDetail,fetchUsers,fetchUserDetail,fetchGraphQL,queries} from '../../src/services/api.js';
describe('APIs REST y GraphQL simuladas con MSW',()=>{
 test('GET REST devuelve libros, géneros y resumen',async()=>{
  expect((await fetchBooks()).length).toBe(37);
  expect((await fetchGenres())).toContain('Fantasía');
  expect((await fetchSummary()).usuarios).toBe(12);
 });
 test('GraphQL devuelve los usuarios y préstamos y el detalle de un libro',async()=>{
  const libro=await fetchBookDetail('lib-001');expect(libro.titulo).toBe('La casa del faro');
  expect(libro.prestamosActivos).toHaveLength(2);
  const users=await fetchUsers();expect(users).toHaveLength(12);
  expect((await fetchUserDetail('usr-001')).nombre).toBe('Ana González');
  expect(await fetchBookDetail('inexistente')).toBeNull();
  expect(await fetchUserDetail('inexistente')).toBeNull();
 });
 test('informa errores REST de forma legible',async()=>{
  server.use(rest.get('/api/generos',(_req,res,ctx)=>res(ctx.status(500))));
  await expect(fetchGenres()).rejects.toThrow('500');
 });
 test('informa errores GraphQL en el payload',async()=>{
  server.use(rest.post('/graphql',(_req,res,ctx)=>res(ctx.json({errors:[{message:'Consulta inválida'}]}))));
  await expect(fetchGraphQL(queries.users,{},'users')).rejects.toThrow('Consulta inválida');
 });
 test('informa errores de respuesta GraphQL incompleta',async()=>{
  server.use(rest.post('/graphql',(_req,res,ctx)=>res(ctx.json({ok:true}))));
  await expect(fetchUsers()).rejects.toThrow('no devolvió datos');
 });
 test('detecta un error HTTP GraphQL',async()=>{
  server.use(rest.post('/graphql',(_req,res,ctx)=>res(ctx.status(503),ctx.json({error:'no disponible'}))));
  await expect(fetchUserDetail('usr-001')).rejects.toThrow('503');
 });
});
