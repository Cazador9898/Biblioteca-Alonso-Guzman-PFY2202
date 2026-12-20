import {NavLink,Navigate,Route,Routes} from 'react-router-dom';
import {BookOpen,House,Users,LibraryBig} from 'lucide-react';
import Home from './pages/Home.jsx';
import Books from './pages/Books.jsx';
import BookDetail from './pages/BookDetail.jsx';
import UsersPage from './pages/Users.jsx';
import UserDetail from './pages/UserDetail.jsx';
const links=[{to:'/',text:'Inicio',Icon:House,end:true},{to:'/libros',text:'Libros',Icon:BookOpen},{to:'/usuarios',text:'Lectores y préstamos',Icon:Users}];
export default function App(){return <div className="min-h-screen flex flex-col"><a href="#contenido" className="skip-link">Saltar al contenido</a>
 <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur"><div className="shell flex flex-wrap items-center justify-between gap-4 py-4"><NavLink to="/" className="brand"><span className="brand-mark"><LibraryBig size={25}/></span><span>getio<span className="text-amber-600">mark</span><span className="text-teal-700">.</span><small>Lecturas para Todos</small></span></NavLink><nav className="flex flex-wrap items-center gap-2" aria-label="Navegación principal">{links.map(({to,text,Icon,end})=><NavLink key={to} end={end} to={to} className={({isActive})=>`navlink ${isActive?'navlink-active':''}`}><Icon size={16}/>{text}</NavLink>)}</nav></div></header>
 <main id="contenido" className="shell flex-1 py-9 md:py-12"><Routes><Route path="/" element={<Home/>}/><Route path="/libros" element={<Books/>}/><Route path="/libros/:id" element={<BookDetail/>}/><Route path="/usuarios" element={<UsersPage/>}/><Route path="/usuarios/:id" element={<UserDetail/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></main>
 <footer className="bg-[#102c38] text-slate-300"><div className="shell flex flex-wrap gap-3 justify-between py-6 text-sm"><p>© 2026 getiomark · Biblioteca Lecturas para Todos</p><p>Proyecto educativo · Datos ficticios · Solo lectura</p></div></footer></div>;
}
