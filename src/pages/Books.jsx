import {useEffect} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {BookCard,Notice,SectionHeading,StateLoader} from '../components/Ui.jsx';
import {loadLibrary,retryLibrary,resetFilters,setGenre,setSearch,selectVisibleBooks} from '../store/librarySlice.js';
export default function Books(){
 const dispatch=useDispatch();const {genres,genre,query,catalogStatus,catalogError}=useSelector(s=>s.library);
 const visible=useSelector(selectVisibleBooks);
 useEffect(()=>{if(catalogStatus==='idle')dispatch(loadLibrary());},[catalogStatus,dispatch]);
 return <section><SectionHeading eyebrow="Catálogo de Lecturas para Todos" title="Explora nuestros libros" description="Filtra por género, título, autor o ISBN. Se muestran como máximo 10 títulos por cada género, sin alterar los datos originales."/>
  <div className="filter-panel"><div><label htmlFor="genre" className="form-label">Género literario</label><select className="form-field" id="genre" value={genre} onChange={e=>dispatch(setGenre(e.target.value))}><option value="Todos">Todos los géneros</option>{genres.map(g=><option value={g} key={g}>{g}</option>)}</select></div><div className="flex-1"><label className="form-label" htmlFor="search">Buscar libros</label><input className="form-field" id="search" type="search" placeholder="Título, autor o ISBN..." value={query} onChange={e=>dispatch(setSearch(e.target.value))}/></div><button className="btn btn-secondary self-end" onClick={()=>dispatch(resetFilters())}>Limpiar filtros</button></div>
  {catalogStatus==='loading'||catalogStatus==='idle'?<StateLoader text="Consultando el catálogo REST..."/>:catalogStatus==='failed'?<Notice kind="error" onRetry={()=>{dispatch(retryLibrary());dispatch(loadLibrary());}}>{catalogError}</Notice>:<>
    <div className="flex items-center justify-between mb-5"><p className="font-medium text-slate-600" data-testid="cantidad-resultados">{visible.length} títulos encontrados</p><span className="text-xs rounded-full bg-amber-50 border border-amber-200 px-3 py-1.5 text-amber-800">Máximo 10 libros por género</span></div>
    {visible.length===0?<Notice>No se encontraron títulos. Cambia los filtros o limpia la búsqueda.</Notice>:<div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{visible.map(book=><BookCard key={book.id} book={book}/>)}</div>}
  </>}
 </section>;
}
