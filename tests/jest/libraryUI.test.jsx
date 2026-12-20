import React from 'react';
import {render,screen,within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {Provider} from 'react-redux';
import {MemoryRouter} from 'react-router-dom';
import {rest} from 'msw';
import {server} from './mocks/server.js';
import App from '../../src/App.jsx';
import {makeStore} from '../../src/store/index.js';
function mount(path='/'){
 const store=makeStore();const output=render(<Provider store={store}><MemoryRouter initialEntries={[path]}><App/></MemoryRouter></Provider>);
 return {...output,store};
}
describe('Componentes y flujos de usuario con React Testing Library',()=>{
 test('inicio muestra las cifras consultadas desde REST y los libros destacados',async()=>{
  mount('/');expect(screen.getByText(/Historias al alcance/i)).toBeInTheDocument();
  expect(await screen.findByText('37')).toBeInTheDocument();
  expect(screen.getByText('La casa del faro')).toBeInTheDocument();
  expect(screen.getAllByTestId('libro-tarjeta')).toHaveLength(3);
 });
 test('navega al catálogo y muestra todos los títulos',async()=>{
  mount('/');await userEvent.click(screen.getByRole('link',{name:/Libros/i}));
  expect(await screen.findByTestId('cantidad-resultados')).toHaveTextContent('37 títulos encontrados');
  expect(screen.getAllByTestId('libro-tarjeta')).toHaveLength(37);
 });
 test('filtro por género y búsqueda son dinámicos y reversibles',async()=>{
  mount('/libros');await screen.findByText('37 títulos encontrados');
  await userEvent.selectOptions(screen.getByLabelText('Género literario'),'Misterio');
  expect(screen.getAllByTestId('libro-tarjeta')).toHaveLength(6);
  await userEvent.type(screen.getByLabelText('Buscar libros'),'llave');
  expect(screen.getAllByTestId('libro-tarjeta')).toHaveLength(1);
  await userEvent.click(screen.getByRole('button',{name:'Limpiar filtros'}));
  expect(screen.getAllByTestId('libro-tarjeta')).toHaveLength(37);
 });
 test('búsqueda sin resultados informa claramente',async()=>{
  mount('/libros');await screen.findByText('37 títulos encontrados');
  await userEvent.type(screen.getByLabelText('Buscar libros'),'ningunlibrozz');
  expect(screen.getByText(/No se encontraron títulos/)).toBeInTheDocument();
 });
 test('ficha de libro integra GraphQL, usuario, fechas y existencias',async()=>{
  mount('/libros/lib-001');expect(await screen.findByRole('heading',{name:'La casa del faro'})).toBeInTheDocument();
  expect(screen.getByText('Ana González')).toBeInTheDocument();
  expect(screen.getByText('María Fernández')).toBeInTheDocument();
  expect(screen.getByText('Ficha bibliográfica')).toBeInTheDocument();
  expect(screen.getByText('Disponibilidad')).toBeInTheDocument();
 });
 test('libro inexistente muestra mensaje, no pantalla en blanco',async()=>{
  mount('/libros/otro');expect(await screen.findByText('El libro solicitado no existe.')).toBeInTheDocument();
 });
 test('lista de lectores y sus préstamos llega desde GraphQL',async()=>{
  mount('/usuarios');expect(await screen.findAllByTestId('usuario-tarjeta')).toHaveLength(12);
  expect(screen.getByText('Ana González')).toBeInTheDocument();
  expect(screen.getAllByText(/préstamo\(s\) activo\(s\)/)).toHaveLength(12);
 });
 test('ficha de lector muestra libros, ISBN y fechas',async()=>{
  mount('/usuarios/usr-001');expect(await screen.findByRole('heading',{name:'Ana González'})).toBeInTheDocument();
  expect(screen.getByText('La casa del faro')).toBeInTheDocument();
  expect(screen.getByText('Libros actualmente prestados')).toBeInTheDocument();
  const table=screen.getByRole('table');expect(within(table).getAllByText(/978-956-/).length).toBeGreaterThan(0);
 });
 test('lector inexistente informa un error comprensible',async()=>{
  mount('/usuarios/usr-999');expect(await screen.findByText('El usuario no existe.')).toBeInTheDocument();
 });
 test('error REST muestra opción de reintento',async()=>{
  server.use(rest.get('/api/libros',(_req,res,ctx)=>res(ctx.status(500))));
  mount('/libros');expect(await screen.findByRole('alert')).toHaveTextContent('500');
  expect(screen.getByRole('button',{name:'Reintentar'})).toBeInTheDocument();
 });
 test('error GraphQL permite repetir la consulta',async()=>{
  server.use(rest.post('/graphql',(_req,res,ctx)=>res(ctx.status(503))));
  mount('/libros/lib-001');expect(await screen.findByRole('alert')).toHaveTextContent('503');
  expect(screen.getByRole('button',{name:'Reintentar'})).toBeInTheDocument();
 });
 test('navegación principal mantiene los enlaces y acceso directo',async()=>{
  mount('/');
  expect(screen.getByRole('link',{name:/Inicio/i})).toHaveAttribute('href','/');
  expect(screen.getByRole('link',{name:/Lectores y préstamos/i})).toHaveAttribute('href','/usuarios');
  await userEvent.click(screen.getByRole('link',{name:/Lectores y préstamos/i}));
  expect(await screen.findByText('Usuarios de la biblioteca')).toBeInTheDocument();
 });
});
