import {useEffect} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {Link,useParams} from 'react-router-dom';
import {ArrowLeft} from 'lucide-react';
import {loadUser,resetUser} from '../store/librarySlice.js';
import {Notice,SectionHeading,StateLoader} from '../components/Ui.jsx';
export default function UserDetail(){
 const {id}=useParams();const dispatch=useDispatch();const {user,userStatus,userError}=useSelector(s=>s.library);
 useEffect(()=>{dispatch(loadUser(id));return ()=>dispatch(resetUser());},[dispatch,id]);
 return <section><Link className="back-link" to="/usuarios"><ArrowLeft size={17}/> Volver a lectores</Link>
  {userStatus==='loading'||userStatus==='idle'?<StateLoader text="Consultando el usuario mediante GraphQL..."/>:userStatus==='failed'?<Notice kind="error" onRetry={()=>dispatch(loadUser(id))}>{userError}</Notice>:!user?<Notice kind="error">El usuario no existe.</Notice>:<><SectionHeading eyebrow="Ficha de lector" title={user.nombre} description={user.correo}/><div className="card"><h2 className="subheading">Libros actualmente prestados</h2>{!user.prestamosActivos.length?<Notice>Este usuario no mantiene libros prestados.</Notice>:<div className="overflow-x-auto"><table className="w-full table-auto text-left"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="p-3">Título y autor</th><th className="p-3">ISBN</th><th className="p-3">Fecha préstamo</th><th className="p-3">Devolución</th></tr></thead><tbody>{user.prestamosActivos.map(p=><tr key={p.id} className="border-t border-slate-100"><td className="p-3"><Link className="font-semibold text-teal-800 underline" to={`/libros/${p.libro?.id}`}>{p.libro?.titulo}</Link><p className="text-sm text-slate-500">{p.libro?.autor}</p></td><td className="p-3 font-mono text-xs">{p.libro?.isbn}</td><td className="p-3">{p.fechaPrestamo}</td><td className="p-3">{p.fechaDevolucion}</td></tr>)}</tbody></table></div>}</div></>}
 </section>;
}
