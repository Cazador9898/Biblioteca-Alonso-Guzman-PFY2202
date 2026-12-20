/** GraphQL mock auténtico (graphql-js): consultas estrictamente de lectura. */
import {buildSchema, graphql} from 'graphql';
import {getBook, getUser, listUsers} from '../src/domain/library.js';
export const schema = buildSchema(`
  type UsuarioSimple { id: ID!, nombre: String!, correo: String! }
  type LibroSimple { id: ID!, titulo: String!, autor: String!, isbn: String! }
  type PrestamoLibro { id: ID!, fechaPrestamo: String!, fechaDevolucion: String!, usuario: UsuarioSimple }
  type PrestamoUsuario { id: ID!, fechaPrestamo: String!, fechaDevolucion: String!, libro: LibroSimple }
  type Prestatario { id: ID!, nombre: String!, fechaPrestamo: String!, fechaDevolucion: String! }
  type Libro {
    id: ID!, titulo: String!, autor: String!, isbn: String!, genero: String!, sinopsis: String!, anio: Int!,
    copiasTotales: Int!, copiasPrestadas: Int!, copiasDisponibles: Int!,
    prestatarios: [Prestatario!]!, prestamosActivos: [PrestamoLibro!]!
  }
  type Usuario { id: ID!, nombre: String!, correo: String!, prestamosActivos: [PrestamoUsuario!]! }
  type Query {
    libro(id: ID!): Libro
    usuarios: [Usuario!]!
    usuario(id: ID!): Usuario
  }
`);
export function executeLibraryQuery(data, {query,variables,operationName} = {}) {
  return graphql({schema,source:query,variableValues:variables,operationName,
    rootValue:{libro:({id})=>getBook(data,id),usuarios:()=>listUsers(data),usuario:({id})=>getUser(data,id)}});
}
