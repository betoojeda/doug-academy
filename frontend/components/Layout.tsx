
import React, { useState, useRef, useEffect } from 'react';
import { User } from '../types';
import { 
  LayoutGrid, 
  BookOpen, 
  UserCircle, 
  Settings, 
  LogOut, 
  ShieldCheck, 
  PlusCircle, 
  Search, 
  LogIn, 
  Camera, 
  X, 
  Check,
  RotateCcw
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  activeView: string;
  onNavigate: (view: any) => void;
  onLogout: () => void;
  onSwitchRole: () => void;
  onAuthClick: () => void;
  onUpdateAvatar: (newAvatar: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  user, 
  activeView, 
  onNavigate, 
  onLogout, 
  onSwitchRole, 
  onAuthClick,
  onUpdateAvatar 
}) => {
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("No se pudo acceder a la cámara. Por favor, verifica los permisos.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setIsCameraActive(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
        stopCamera();
      }
    }
  };

  const saveAvatar = () => {
    if (capturedImage) {
      onUpdateAvatar(capturedImage);
      closeModal();
    }
  };

  const closeModal = () => {
    stopCamera();
    setCapturedImage(null);
    setIsCameraModalOpen(false);
  };

  useEffect(() => {
    if (isCameraModalOpen && !capturedImage) {
      startCamera();
    }
    return () => stopCamera();
  }, [isCameraModalOpen]);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-slate-200">
      {/* Sidebar */}
      <aside className={`w-72 glass border-r border-white/10 flex-col transition-all duration-300 hidden md:flex`}>
        <div className="p-8">
          <div className="flex flex-col cursor-pointer group" onClick={() => onNavigate('LANDING')}>
            <h1 className="text-xl font-extrabold font-outfit text-white group-hover:text-indigo-400 transition-colors">Douglas Zapata</h1>
            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mt-1 opacity-80">Creativo Audiovisual</span>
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
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 mb-4 border border-white/5 relative group/profile">
                <div className="relative">
                  <img src={user.avatar} alt="avatar" className="w-10 h-10 rounded-full border border-indigo-500/50 object-cover" />
                  <button 
                    onClick={() => setIsCameraModalOpen(true)}
                    className="absolute -bottom-1 -right-1 bg-indigo-600 rounded-full p-1 border border-slate-950 text-white opacity-0 group-hover/profile:opacity-100 transition-opacity hover:bg-indigo-500"
                  >
                    <Camera size={10} />
                  </button>
                </div>
                <div className="overflow-hidden flex-1">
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

      {/* Camera Modal */}
      {isCameraModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass w-full max-w-lg rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold font-outfit text-white">Actualizar Avatar</h3>
                <button onClick={closeModal} className="p-2 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="relative aspect-square bg-black rounded-3xl overflow-hidden mb-8 border border-white/5">
                {!capturedImage ? (
                  <>
                    <video 
                      ref={videoRef} 
                      autoPlay 
                      playsInline 
                      className="w-full h-full object-cover scale-x-[-1]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-48 h-48 border-2 border-white/30 rounded-full border-dashed" />
                    </div>
                  </>
                ) : (
                  <img src={capturedImage} alt="captured" className="w-full h-full object-cover" />
                )}
                <canvas ref={canvasRef} className="hidden" />
              </div>

              <div className="flex gap-4">
                {!capturedImage ? (
                  <button 
                    onClick={capturePhoto}
                    className="flex-1 bg-white text-slate-950 py-4 rounded-2xl font-bold shadow-xl transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
                  >
                    <Camera size={20} /> Capturar Foto
                  </button>
                ) : (
                  <>
                    <button 
                      onClick={() => { setCapturedImage(null); startCamera(); }}
                      className="flex-1 bg-white/5 text-white py-4 rounded-2xl font-bold border border-white/10 transition-all hover:bg-white/10 flex items-center justify-center gap-2"
                    >
                      <RotateCcw size={20} /> Reintentar
                    </button>
                    <button 
                      onClick={saveAvatar}
                      className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-indigo-600/30 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
                    >
                      <Check size={20} /> Guardar
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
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
