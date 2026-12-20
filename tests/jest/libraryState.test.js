import {makeStore} from '../../src/store/index.js';
import {setGenre,setSearch,resetFilters,resetBook,resetUser,loadLibrary,loadBook,loadUser,loadUsers,retryLibrary,retryUsers,selectVisibleBooks} from '../../src/store/librarySlice.js';
describe('Redux: navegación de estado, consulta y filtros',()=>{
 test('estado inicial y modificación de filtros',()=>{
  const s=makeStore();expect(s.getState().library.genre).toBe('Todos');
  s.dispatch(setGenre('Fantasía'));s.dispatch(setSearch('TORRE'));
  expect(s.getState().library.query).toBe('TORRE');s.dispatch(resetFilters());expect(s.getState().library.genre).toBe('Todos');
  s.dispatch(resetBook());s.dispatch(resetUser());expect(s.getState().library.book).toBeNull();
 });
 test('Carga REST con estado global; filtros sin pérdida de datos',async()=>{
  const s=makeStore();await s.dispatch(loadLibrary());
  expect(s.getState().library.catalogStatus).toBe('succeeded');
  expect(selectVisibleBooks(s.getState())).toHaveLength(37);
  s.dispatch(setGenre('Misterio'));
  expect(selectVisibleBooks(s.getState()).every(x=>x.genero==='Misterio')).toBe(true);
  s.dispatch(setSearch('NO EXISTE'));
  expect(selectVisibleBooks(s.getState())).toHaveLength(0);
  expect(s.getState().library.books).toHaveLength(37);
  s.dispatch(resetFilters());expect(selectVisibleBooks(s.getState())).toHaveLength(37);
  await s.dispatch(loadLibrary());expect(s.getState().library.books).toHaveLength(37);
 });
 test('carga detalles GraphQL y usuarios',async()=>{
  const s=makeStore();await s.dispatch(loadBook('lib-001'));
  expect(s.getState().library.bookStatus).toBe('succeeded');
  expect(s.getState().library.book.titulo).toBe('La casa del faro');
  await s.dispatch(loadUsers());expect(s.getState().library.users).toHaveLength(12);
  await s.dispatch(loadUser('usr-001'));expect(s.getState().library.userStatus).toBe('succeeded');
  s.dispatch(resetUser());expect(s.getState().library.userStatus).toBe('idle');
  s.dispatch(retryLibrary());s.dispatch(retryUsers());expect(s.getState().library.usersStatus).toBe('idle');
 });
});
