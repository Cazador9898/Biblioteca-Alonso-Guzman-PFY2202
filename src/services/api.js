import {runtimeEnv} from '../config/runtimeEnv.js';
import {getBook,getUser,listBooks,listUsers,limitByGenre,summary} from '../domain/library.js';

const base = runtimeEnv.BASE_URL || '/';
const pagesMode = runtimeEnv.VITE_GITHUB_PAGES === 'true';
let snapshotPromise;
export const queries = {
  book: `query LibroPrestado($id: ID!) { libro(id: $id) { id titulo autor isbn genero sinopsis anio copiasTotales copiasPrestadas copiasDisponibles prestamosActivos { id fechaPrestamo fechaDevolucion usuario { id nombre correo } } } }`,
  users: `query UsuariosPrestamos { usuarios { id nombre correo prestamosActivos { id fechaPrestamo fechaDevolucion libro { id titulo autor isbn } } } }`,
  user: `query UsuarioPrestamos($id: ID!) { usuario(id: $id) { id nombre correo prestamosActivos { id fechaPrestamo fechaDevolucion libro { id titulo autor isbn } } } }`,
};
export async function getSnapshot() {
  if (!snapshotPromise) snapshotPromise = fetch(`${base}mock/biblioteca.json`).then(r => {
    if (!r.ok) throw new Error('No se pudieron cargar los datos de demostración.');
    return r.json();
  }).catch(e => {snapshotPromise = null; throw e;});
  return snapshotPromise;
}
async function fetchJSON(path,options) {
  const response = await fetch(`${base}${path}`,options);
  if (!response.ok) throw new Error(`La API respondió ${response.status}. Intenta nuevamente.`);
  return response.json();
}
async function fallbackRest(type) {
  const data=await getSnapshot();
  if(type==='books')return {data:limitByGenre(listBooks(data),10)};
  if(type==='genres')return {data:data.generos};
  return {data:summary(data)};
}
async function rest(path,kind) {
  try{return await fetchJSON(path);}
  catch(error){if(!pagesMode)throw error;return fallbackRest(kind);}
}
export async function fetchBooks(){return (await rest('api/libros','books')).data;}
export async function fetchGenres(){return (await rest('api/generos','genres')).data;}
export async function fetchSummary(){return (await rest('api/resumen','summary')).data;}
async function fallbackGraphQL(type,id) {
  const data=await getSnapshot();
  if(type==='book')return {data:{libro:getBook(data,id)}};
  if(type==='user')return {data:{usuario:getUser(data,id)}};
  return {data:{usuarios:listUsers(data)}};
}
export async function fetchGraphQL(query,variables={},kind='users') {
  let payload;
  try {
    payload=await fetchJSON('graphql',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query,variables})});
  } catch(error){if(!pagesMode)throw error;payload=await fallbackGraphQL(kind,variables.id);}
  if(payload.errors?.length)throw new Error(payload.errors[0].message || 'Error de consulta GraphQL');
  if(!payload.data)throw new Error('La API GraphQL no devolvió datos.');
  return payload.data;
}
export async function fetchBookDetail(id){return (await fetchGraphQL(queries.book,{id},'book')).libro;}
export async function fetchUsers(){return (await fetchGraphQL(queries.users,{},'users')).usuarios;}
export async function fetchUserDetail(id){return (await fetchGraphQL(queries.user,{id},'user')).usuario;}
