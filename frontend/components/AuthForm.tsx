
import React, { useState } from 'react';
import { LogIn, UserPlus, Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';
import { User } from '../types';

interface AuthFormProps {
  onAuth: (user: User) => void;
  onCancel: () => void;
  existingUsers: User[];
}

const AuthForm: React.FC<AuthFormProps> = ({ onAuth, onCancel, existingUsers }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLogin) {
      const user = existingUsers.find(u => u.email === email);
      if (user) {
        onAuth(user);
      } else {
        alert('Usuario no encontrado. Prueba con admin@editmaster.com');
      }
    } else {
      const newUser: User = {
        id: `u-${Date.now()}`,
        name,
        email,
        role: 'USER',
        avatar: `https://i.pravatar.cc/150?u=${email}`,
        enrolledCourses: [],
        progress: {},
        completedLessons: []
      };
      onAuth(newUser);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="glass w-full max-w-md rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold font-outfit mb-2">
              {isLogin ? '¡Bienvenido de nuevo!' : 'Crea tu cuenta'}
            </h2>
            <p className="text-slate-400 text-sm">
              {isLogin ? 'Ingresa tus credenciales para continuar' : 'Únete a la comunidad de editores pro'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  required
                  type="text"
                  placeholder="Nombre completo"
                  className="w-full bg-slate-900 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm focus:border-indigo-500 outline-none transition-all"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>
            )}
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                required
                type="email"
                placeholder="Correo electrónico"
                className="w-full bg-slate-900 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm focus:border-indigo-500 outline-none transition-all"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                required
                type="password"
                placeholder="Contraseña"
                className="w-full bg-slate-900 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm focus:border-indigo-500 outline-none transition-all"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl font-bold shadow-xl shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 mt-6"
            >
              {isLogin ? 'Iniciar Sesión' : 'Registrarse'}
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="mt-8 text-center space-y-4">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
            </button>
            <br />
            <button 
              onClick={onCancel}
              className="text-xs text-slate-600 hover:text-slate-400"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
