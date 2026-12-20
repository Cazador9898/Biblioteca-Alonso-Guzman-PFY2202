import {rest} from 'msw';
import data from '../../../server/data/biblioteca.json';
import {getBook,getUser,listBooks,listUsers,limitByGenre,summary} from '../../../src/domain/library.js';
export const handlers=[
 rest.get('/api/libros',(req,res,ctx)=>res(ctx.json({data:limitByGenre(listBooks(data,req.url.searchParams.get('genero')||'',req.url.searchParams.get('q')||''),10)}))),
 rest.get('/api/generos',(_req,res,ctx)=>res(ctx.json({data:data.generos}))),
 rest.get('/api/resumen',(_req,res,ctx)=>res(ctx.json({data:summary(data)}))),
 rest.post('/graphql',(req,res,ctx)=>{
  const {query,variables}=req.body||{};
  if(!query)return res(ctx.status(400),ctx.json({errors:[{message:'Falta query'}]}));
  if(/\busuarios\s*\{/.test(query))return res(ctx.json({data:{usuarios:listUsers(data)}}));
  if(/\busuario\s*\(/.test(query))return res(ctx.json({data:{usuario:getUser(data,variables?.id)}}));
  if(/\blibro\s*\(/.test(query))return res(ctx.json({data:{libro:getBook(data,variables?.id)}}));
  return res(ctx.status(400),ctx.json({errors:[{message:'Consulta no soportada'}]}));
 }),
];
