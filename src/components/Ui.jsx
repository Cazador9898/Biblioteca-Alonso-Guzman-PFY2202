import {Link} from 'react-router-dom';
import {BookOpen,ArrowUpRight,BookMarked,Users,Hourglass,LibraryBig} from 'lucide-react';
export function SectionHeading({eyebrow,title,description}) {
 return <div className="mb-8"><p className="overline">{eyebrow}</p><h1 className="heading">{title}</h1>{description&&<p className="muted mt-3 max-w-3xl">{description}</p>}</div>;
}
export function Notice({children,kind='info',onRetry}){
 return <div role={kind==='error'?'alert':'status'} className={`notice ${kind==='error'?'notice-error':''}`}>{children}{onRetry&&<button className="btn btn-secondary ml-4" onClick={onRetry}>Reintentar</button>}</div>;
}
export function StateLoader({text='Cargando información...'}){return <div role="status" className="rounded-2xl bg-white p-10 text-center text-slate-600 shadow-sm"><span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-amber-500 border-t-transparent align-middle mr-2" />{text}</div>;}
const icons={books:BookOpen,users:Users,loans:BookMarked,copies:LibraryBig,hour:Hourglass};
export function StatCard({label,value,type='books'}){const Icon=icons[type]||BookOpen;return <div className="card flex items-center gap-4"><div className="rounded-2xl bg-teal-50 p-3 text-teal-800"><Icon size={25} /></div><div><p className="text-sm font-medium text-slate-500">{label}</p><p className="text-3xl font-bold text-slate-900">{value??'...'}</p></div></div>;}
export function BookCard({book}) {return <article className="card book-card" data-testid="libro-tarjeta">
  <div className="book-cover"><BookOpen size={44} strokeWidth={1.4}/><span className="book-cover-type">{book.genero}</span></div>
  <div className="book-body"><p className="overline">{book.genero}</p><h3 className="text-xl font-bold text-slate-900 leading-snug">{book.titulo}</h3><p className="text-sm text-slate-600 mt-1">{book.autor}</p><p className="text-xs mt-2 font-mono text-slate-500">ISBN {book.isbn}</p>
   <div className="mt-4 flex flex-wrap gap-2"><span className="badge badge-green">{book.copiasDisponibles} disponibles</span><span className="badge badge-yellow">{book.copiasPrestadas} prestadas</span></div>
   <div className="mt-4 border-t border-slate-100 pt-3"><p className="text-xs font-semibold text-slate-600">Usuarios con copias prestadas</p><p className="text-sm text-slate-600 mt-1">{book.prestatarios.length?book.prestatarios.map(p=>p.nombre).join(', '):'Sin préstamos activos'}</p></div>
   <Link className="btn btn-dark mt-5 w-full justify-center" to={`/libros/${book.id}`}>Ver detalle <ArrowUpRight size={17} /></Link>
  </div>
 </article>;}
