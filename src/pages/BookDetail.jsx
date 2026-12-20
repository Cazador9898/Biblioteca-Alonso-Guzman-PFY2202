import {useEffect} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {Link,useParams} from 'react-router-dom';
import {ArrowLeft,BookOpen,CalendarDays} from 'lucide-react';
import {loadBook,resetBook} from '../store/librarySlice.js';
import {Notice,SectionHeading,StateLoader} from '../components/Ui.jsx';
export default function BookDetail(){
 const {id}=useParams();const dispatch=useDispatch();const {book,bookStatus,bookError}=useSelector(s=>s.library);
 useEffect(()=>{dispatch(loadBook(id));return ()=>{dispatch(resetBook());};},[dispatch,id]);
 return <section><Link className="back-link" to="/libros"><ArrowLeft size={17}/> Volver al catálogo</Link>
  {bookStatus==='loading'||bookStatus==='idle'?<StateLoader text="Consultando el libro mediante GraphQL..."/>:bookStatus==='failed'?<Notice kind="error" onRetry={()=>dispatch(loadBook(id))}>{bookError}</Notice>:!book?<Notice kind="error">El libro solicitado no existe.</Notice>:<>
    <SectionHeading eyebrow={`Género · ${book.genero}`} title={book.titulo} description={book.sinopsis}/>
    <div className="grid gap-6 lg:grid-cols-3"><div className="lg:col-span-2 space-y-6"><div className="card"><h2 className="subheading">Ficha bibliográfica</h2><dl className="detail-grid"><dt>Autor</dt><dd>{book.autor}</dd><dt>ISBN</dt><dd className="font-mono">{book.isbn}</dd><dt>Año de publicación</dt><dd>{book.anio}</dd><dt>Género</dt><dd>{book.genero}</dd></dl></div>
      <div className="card"><h2 className="subheading">Préstamos activos</h2><p className="muted mb-4">Usuarios con una copia actualmente prestada. Fechas de entrega registradas en el mock.</p>{!book.prestamosActivos.length?<Notice>No hay préstamos activos para este título.</Notice>:<div className="space-y-3">{book.prestamosActivos.map(p=><div className="loan-row" key={p.id}><div><Link className="font-bold text-teal-800 hover:underline" to={`/usuarios/${p.usuario?.id}`}>{p.usuario?.nombre}</Link><p className="text-sm text-slate-500">{p.usuario?.correo}</p></div><div className="text-sm text-slate-600"><CalendarDays className="inline mr-1" size={15}/> {p.fechaPrestamo} → {p.fechaDevolucion}</div></div>)}</div>}</div>
    </div><aside className="card h-fit"><BookOpen size={34} className="text-teal-700"/><h2 className="subheading mt-3">Disponibilidad</h2><div className="mt-5 space-y-4"><div className="stat-line"><span>Copias totales</span><b>{book.copiasTotales}</b></div><div className="stat-line"><span>Copias prestadas</span><b>{book.copiasPrestadas}</b></div><div className="stat-line"><span>Copias disponibles</span><b className="text-emerald-700">{book.copiasDisponibles}</b></div></div><p className="muted mt-6">Consulta informativa. Esta aplicación no permite gestionar préstamos.</p></aside></div>
   </>}
 </section>;
}
