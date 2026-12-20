import {useEffect} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {Link} from 'react-router-dom';
import {ArrowRight,UserRound} from 'lucide-react';
import {loadUsers,retryUsers} from '../store/librarySlice.js';
import {Notice,SectionHeading,StateLoader} from '../components/Ui.jsx';
export default function Users(){
 const dispatch=useDispatch();const {users,usersStatus,usersError}=useSelector(s=>s.library);
 useEffect(()=>{if(usersStatus==='idle')dispatch(loadUsers());},[usersStatus,dispatch]);
 return <section><SectionHeading eyebrow="Lectores y préstamos" title="Usuarios de la biblioteca" description="Consulta cada lector y los libros que mantiene en préstamo activo, con fechas registradas y datos bibliográficos. Información obtenida mediante GraphQL."/>
  {usersStatus==='loading'||usersStatus==='idle'?<StateLoader text="Consultando lectores mediante GraphQL..."/>:usersStatus==='failed'?<Notice kind="error" onRetry={()=>{dispatch(retryUsers());dispatch(loadUsers());}}>{usersError}</Notice>:<div className="grid gap-5 md:grid-cols-2">{users.map(user=><article className="card" data-testid="usuario-tarjeta" key={user.id}><div className="flex items-center gap-3 mb-4"><div className="rounded-full p-3 bg-teal-50 text-teal-800"><UserRound size={24}/></div><div><h2 className="text-xl font-bold">{user.nombre}</h2><p className="text-sm text-slate-500">{user.correo}</p></div></div><p className="font-semibold text-sm mb-2">{user.prestamosActivos.length} préstamo(s) activo(s)</p><ul className="space-y-2 text-sm text-slate-600">{user.prestamosActivos.slice(0,3).map(p=><li key={p.id}>• {p.libro?.titulo} <span className="text-slate-400">({p.fechaDevolucion})</span></li>)}{user.prestamosActivos.length===0&&<li>Sin préstamos activos</li>}</ul><Link className="btn btn-dark mt-5" to={`/usuarios/${user.id}`}>Ver ficha <ArrowRight size={16}/></Link></article>)}</div>}
 </section>;
}
