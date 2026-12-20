import {useEffect} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {Link} from 'react-router-dom';
import {ArrowRight,Bookmark,ShieldCheck,Search} from 'lucide-react';
import {loadLibrary,retryLibrary} from '../store/librarySlice.js';
import {BookCard,Notice,SectionHeading,StatCard,StateLoader} from '../components/Ui.jsx';
export default function Home(){
 const dispatch=useDispatch();const {catalogStatus,catalogError,stats,books}=useSelector(s=>s.library);
 useEffect(()=>{if(catalogStatus==='idle')dispatch(loadLibrary());},[dispatch,catalogStatus]);
 return <>
  <section className="hero"><div className="hero-copy"><p className="overline text-amber-200">Biblioteca digital · Evaluación final</p><h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">Historias al alcance <span className="text-amber-300">de todos.</span></h1><p className="mt-5 max-w-xl text-slate-200 text-lg">Bienvenido a Lecturas para Todos, la biblioteca de getiomark. Consulta nuestro catálogo, las copias disponibles y los préstamos activos.</p><div className="mt-7 flex flex-wrap gap-3"><Link className="btn btn-gold" to="/libros"><Search size={18}/> Explorar catálogo</Link><Link className="btn btn-outline-white" to="/usuarios">Ver lectores <ArrowRight size={18}/></Link></div></div><div className="hero-art" aria-hidden="true"><div className="book-illustration">📚</div><p>LECTURAS<br/>PARA TODOS</p></div></section>
  <section aria-label="Resumen del catálogo" className="mt-12"><SectionHeading eyebrow="Biblioteca en números" title="Resumen del catálogo" description="Los datos se consultan mediante una API REST de demostración. Son registros ficticios creados para la evaluación."/>
   {catalogStatus==='loading'||catalogStatus==='idle'?<StateLoader/>:catalogStatus==='failed'?<Notice kind="error" onRetry={()=>{dispatch(retryLibrary());dispatch(loadLibrary());}}>{catalogError}</Notice>:<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><StatCard type="books" label="Títulos" value={stats?.titulos}/><StatCard type="copies" label="Copias disponibles" value={stats?.copiasDisponibles}/><StatCard type="loans" label="Préstamos activos" value={stats?.prestamosActivos}/><StatCard type="users" label="Lectores inscritos" value={stats?.usuarios}/></div>}
  </section>
  <section className="mt-12"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="overline">Selección destacada</p><h2 className="text-3xl font-bold mt-2">Una biblioteca para descubrir</h2></div><Link className="btn btn-secondary" to="/libros">Ver todos <ArrowRight size={17}/></Link></div>
  {catalogStatus==='succeeded'&&<div className="grid mt-6 gap-5 md:grid-cols-2 xl:grid-cols-3">{books.slice(0,3).map(book=><BookCard key={book.id} book={book}/>)}</div>}</section>
  <section className="mt-12 mb-4 grid gap-5 sm:grid-cols-2"><div className="info-tile"><Bookmark size={27}/><h3>Préstamos transparentes</h3><p>Consulta fechas de préstamo y devolución junto con la información del lector y del libro.</p></div><div className="info-tile"><ShieldCheck size={27}/><h3>Consulta sin cuenta</h3><p>Acceso directo y solo lectura. Esta demostración no permite crear, editar ni eliminar registros.</p></div></section>
 </>;
}
