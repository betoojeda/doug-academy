
import React from 'react';
import { User } from '../types';
import { LayoutGrid, BookOpen, UserCircle, Settings, LogOut, ShieldCheck, PlusCircle, Search, LogIn } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  activeView: string;
  onNavigate: (view: any) => void;
  onLogout: () => void;
  onSwitchRole: () => void;
  onAuthClick: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, activeView, onNavigate, onLogout, onSwitchRole, onAuthClick }) => {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-slate-200">
      {/* Sidebar */}
      <aside className={`w-72 glass border-r border-white/10 flex-col transition-all duration-300 hidden md:flex`}>
        <div className="p-8">
          <div className="flex flex-col cursor-pointer" onClick={() => onNavigate('LANDING')}>
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">Academia Online</span>
            <h1 className="text-xl font-extrabold font-outfit text-white">Douglas Zapata</h1>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <NavItem 
            icon={<LayoutGrid size={20} />} 
            label="Catálogo" 
            active={activeView === 'LANDING'} 
            onClick={() => onNavigate('LANDING')} 
          />
          {user && (
            <>
              {user.role === 'USER' && (
                <NavItem 
                  icon={<BookOpen size={20} />} 
                  label="Mis Cursos" 
                  active={activeView === 'MY_COURSES'} 
                  onClick={() => onNavigate('MY_COURSES')} 
                />
              )}
              {user.role === 'ADMIN' && (
                <NavItem 
                  icon={<PlusCircle size={20} />} 
                  label="Gestión de Cursos" 
                  active={activeView === 'ADMIN_DASHBOARD'} 
                  onClick={() => onNavigate('ADMIN_DASHBOARD')} 
                />
              )}
              <NavItem 
                icon={<UserCircle size={20} />} 
                label="Mi Perfil" 
                active={activeView === 'PROFILE'} 
                onClick={() => {}} 
              />
            </>
          )}
        </nav>

        <div className="p-6 border-t border-white/10">
          {user ? (
            <>
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 mb-4 border border-white/5">
                <img src={user.avatar} alt="avatar" className="w-10 h-10 rounded-full border border-indigo-500/50" />
                <div className="overflow-hidden">
                  <p className="text-sm font-bold truncate text-white">{user.name}</p>
                  <p className="text-[10px] text-indigo-400 uppercase font-black tracking-tighter">{user.role}</p>
                </div>
              </div>
              <button 
                onClick={onSwitchRole}
                className="w-full mb-2 flex items-center gap-2 px-3 py-2.5 text-xs font-bold text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-xl transition-all"
              >
                <ShieldCheck size={14} />
                Cambiar a {user.role === 'ADMIN' ? 'Alumno' : 'Admin'}
              </button>
              <button 
                onClick={onLogout}
                className="w-full flex items-center gap-2 px-3 py-2.5 text-xs font-bold text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
              >
                <LogOut size={14} />
                Cerrar Sesión
              </button>
            </>
          ) : (
            <button 
              onClick={onAuthClick}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-500/20 transition-all"
            >
              <LogIn size={18} />
              Iniciar Sesión
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative overflow-y-auto">
        <header className="sticky top-0 z-10 glass border-b border-white/10 p-4 flex items-center justify-between">
           <div className="relative w-full max-w-md hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                placeholder="Buscar lecciones o recursos..." 
                className="w-full bg-slate-900/50 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
           </div>
           <div className="flex items-center gap-4">
              <div className="md:hidden font-bold font-outfit gradient-text text-xl">D. Zapata</div>
              {!user && (
                <button onClick={onAuthClick} className="md:hidden bg-indigo-600 px-4 py-1.5 rounded-lg text-sm font-bold">Entrar</button>
              )}
              <button className="p-2 hover:bg-white/5 rounded-full transition-colors text-slate-400">
                <Settings size={20} />
              </button>
           </div>
        </header>
        <div className="p-6 md:p-10">
          {children}
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all ${
      active ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/30' : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'
    }`}
  >
    {icon}
    <span className="font-bold text-sm tracking-wide">{label}</span>
  </button>
);

export default Layout;
