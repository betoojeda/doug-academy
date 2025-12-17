
import React, { useState, useEffect, useMemo } from 'react';
import { User, Course, AppState } from './types';
import { db } from './db';
import Layout from './components/Layout';
import CourseCard from './components/CourseCard';
import CoursePlayer from './components/CoursePlayer';
import AdminDashboard from './components/AdminDashboard';
import AuthForm from './components/AuthForm';
import { Sparkles, BookOpen, Play, Filter, X } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    currentUser: null, 
    courses: db.getCourses(),
    activeView: 'LANDING',
    selectedCourseId: null,
  });

  const [showAuth, setShowAuth] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('Todas');
  const [levelFilter, setLevelFilter] = useState('Todos');

  useEffect(() => {
    if (state.currentUser) {
      db.saveUser(state.currentUser);
    }
  }, [state.currentUser]);

  const handleNavigate = (view: AppState['activeView']) => {
    setState(prev => ({ ...prev, activeView: view, selectedCourseId: null }));
  };

  const handleAuth = (user: User) => {
    setState(prev => ({ ...prev, currentUser: user, activeView: 'LANDING' }));
    setShowAuth(false);
    db.saveUser(user);
  };

  const handleLogout = () => {
    setState(prev => ({ ...prev, currentUser: null, activeView: 'LANDING' }));
  };

  const handleSwitchRole = () => {
    if (!state.currentUser) return;
    const newRole = state.currentUser.role === 'ADMIN' ? 'USER' : 'ADMIN';
    const updatedUser = { ...state.currentUser, role: newRole as any };
    setState(prev => ({ ...prev, currentUser: updatedUser }));
  };

  const handleUpdateAvatar = (newAvatar: string) => {
    if (!state.currentUser) return;
    const updatedUser = { ...state.currentUser, avatar: newAvatar };
    setState(prev => ({ ...prev, currentUser: updatedUser }));
    db.saveUser(updatedUser);
  };

  const handleAddCourse = (newCourse: Course) => {
    db.saveCourse(newCourse);
    setState(prev => ({ ...prev, courses: db.getCourses() }));
  };

  const handleEnroll = (courseId: string) => {
    if (!state.currentUser) {
      setShowAuth(true);
      return;
    }
    
    const isEnrolled = state.currentUser.enrolledCourses.includes(courseId);
    
    if (isEnrolled) {
      setState(prev => ({ ...prev, activeView: 'COURSE_PLAYER', selectedCourseId: courseId }));
    } else {
      const updatedUser = {
        ...state.currentUser,
        enrolledCourses: [...state.currentUser.enrolledCourses, courseId],
        progress: { ...state.currentUser.progress, [courseId]: 0 }
      };
      setState(prev => ({ 
        ...prev, 
        currentUser: updatedUser, 
        activeView: 'COURSE_PLAYER', 
        selectedCourseId: courseId 
      }));
    }
  };

  const handleCompleteLesson = (lessonId: string) => {
    if (!state.currentUser || !state.selectedCourseId) return;
    
    const isCompleted = state.currentUser.completedLessons.includes(lessonId);
    let updatedCompleted = [...state.currentUser.completedLessons];
    
    if (isCompleted) {
      updatedCompleted = updatedCompleted.filter(id => id !== lessonId);
    } else {
      updatedCompleted.push(lessonId);
    }

    const course = state.courses.find(c => c.id === state.selectedCourseId);
    if (!course) return;

    const courseLessons = course.lessons.map(l => l.id);
    const completedInThisCourse = updatedCompleted.filter(id => courseLessons.includes(id)).length;
    const progress = Math.round((completedInThisCourse / courseLessons.length) * 100);

    const updatedUser: User = {
      ...state.currentUser,
      completedLessons: updatedCompleted,
      progress: {
        ...state.currentUser.progress,
        [state.selectedCourseId]: progress
      }
    };

    setState(prev => ({ ...prev, currentUser: updatedUser }));
  };

  const filteredCourses = useMemo(() => {
    return state.courses.filter(course => {
      const categoryMatch = categoryFilter === 'Todas' || course.category === categoryFilter;
      const levelMatch = levelFilter === 'Todos' || course.level === levelFilter;
      return categoryMatch && levelMatch;
    });
  }, [state.courses, categoryFilter, levelFilter]);

  const categories = ['Todas', ...Array.from(new Set(state.courses.map(c => c.category)))];
  const levels = ['Todos', 'Básico', 'Intermedio', 'Avanzado'];

  const selectedCourse = state.courses.find(c => c.id === state.selectedCourseId);

  return (
    <Layout 
      user={state.currentUser} 
      activeView={state.activeView} 
      onNavigate={handleNavigate}
      onLogout={handleLogout}
      onSwitchRole={handleSwitchRole}
      onAuthClick={() => setShowAuth(true)}
      onUpdateAvatar={handleUpdateAvatar}
    >
      {showAuth && (
        <AuthForm 
          onAuth={handleAuth} 
          onCancel={() => setShowAuth(false)} 
          existingUsers={db.getUsers()} 
        />
      )}

      {state.activeView === 'LANDING' && (
        <div className="space-y-16 pb-20">
          <section className="relative h-[500px] rounded-[3.5rem] overflow-hidden group shadow-2xl border border-white/5">
            <img 
              src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1600" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent flex items-center p-8 md:p-20">
              <div className="max-w-2xl space-y-8">
                <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest border border-indigo-500/30 backdrop-blur-md">
                  <Sparkles size={14} /> Douglas Zapata: creativo audiovisual
                </div>
                <h1 className="text-6xl md:text-8xl font-black font-outfit leading-[0.95] tracking-tighter text-white">
                  Edita como un <br /> <span className="gradient-text">Profesional</span>
                </h1>
                <p className="text-xl text-slate-300 leading-relaxed max-w-lg font-medium opacity-90">
                  Transforma tus videos en piezas cinematográficas. Aprende el workflow real de la industria con técnicas de vanguardia.
                </p>
                <div className="flex flex-wrap gap-5 pt-6">
                  <button 
                    onClick={() => !state.currentUser ? setShowAuth(true) : handleNavigate('MY_COURSES')}
                    className="bg-indigo-600 text-white px-12 py-5 rounded-[2rem] font-bold shadow-2xl shadow-indigo-600/40 transition-all hover:scale-105 hover:bg-indigo-500 flex items-center gap-3"
                  >
                    {state.currentUser ? 'Mi Dashboard' : 'Empezar ahora'}
                    <Play size={20} fill="currentColor" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 px-2">
               <div>
                 <h2 className="text-4xl font-black font-outfit tracking-tight text-white">Cursos Disponibles</h2>
                 <p className="text-slate-500 mt-2 font-medium">Explora nuestra selección de masterclasses premium.</p>
               </div>
               
               <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2 p-1 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm">
                    {categories.map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setCategoryFilter(cat)}
                        className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                          categoryFilter === cat 
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 ml-auto md:ml-0">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                      <Filter size={12} /> Nivel:
                    </span>
                    <div className="flex gap-1.5">
                      {levels.map(lvl => (
                        <button 
                          key={lvl}
                          onClick={() => setLevelFilter(lvl)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase border transition-all ${
                            levelFilter === lvl 
                              ? 'border-indigo-500/50 bg-indigo-500/10 text-indigo-400' 
                              : 'border-white/5 text-slate-500 hover:border-white/20'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
               </div>
            </div>

            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {filteredCourses.map((course, index) => (
                  <div 
                    key={`${course.id}-${categoryFilter}-${levelFilter}`} 
                    className="animate-fade-in-up" 
                    style={{ animationDelay: `${index * 0.08}s`, opacity: 0 }}
                  >
                    <CourseCard 
                      course={course} 
                      onClick={() => handleEnroll(course.id)} 
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 glass rounded-[3rem] border-dashed border-2 border-white/10 animate-fade-in-up">
                <div className="bg-slate-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10 text-slate-600">
                  <X size={32} />
                </div>
                <h3 className="text-xl font-bold font-outfit text-white">No se encontraron cursos</h3>
                <p className="text-slate-500 mt-1">Prueba a cambiar tus filtros de búsqueda.</p>
                <button 
                  onClick={() => { setCategoryFilter('Todas'); setLevelFilter('Todos'); }}
                  className="mt-6 text-indigo-400 font-bold hover:text-indigo-300 transition-colors underline underline-offset-4"
                >
                  Limpiar filtros
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      {state.activeView === 'MY_COURSES' && (
        <div className="space-y-10 animate-in slide-in-from-left-4 duration-500 pb-20">
          <div className="flex items-center justify-between bg-white/[0.03] p-12 rounded-[3.5rem] border border-white/10 shadow-inner">
             <div className="space-y-3">
               <h2 className="text-5xl font-black font-outfit text-white leading-tight">Mis Cursos</h2>
               <p className="text-slate-400 text-xl font-medium">Bienvenido, {state.currentUser?.name}.</p>
             </div>
          </div>

          {!state.currentUser?.enrolledCourses.length ? (
            <div className="text-center py-32 glass rounded-[3.5rem] border-dashed border-2 border-white/10">
              <BookOpen className="mx-auto text-slate-700 mb-6" size={80} />
              <p className="text-slate-300 text-2xl font-black font-outfit tracking-tight">No tienes cursos todavía</p>
              <button onClick={() => handleNavigate('LANDING')} className="mt-10 bg-white text-slate-950 px-10 py-4 rounded-2xl font-bold">Explorar</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {state.courses
                .filter(c => state.currentUser?.enrolledCourses.includes(c.id))
                .map((course, index) => (
                  <div 
                    key={course.id} 
                    className="animate-fade-in-up" 
                    style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
                  >
                    <CourseCard 
                      course={course} 
                      progress={state.currentUser?.progress[course.id] || 0}
                      onClick={() => handleEnroll(course.id)} 
                    />
                  </div>
                ))}
            </div>
          )}
        </div>
      )}

      {state.activeView === 'ADMIN_DASHBOARD' && (
        <AdminDashboard 
          existingCourses={state.courses} 
          onAddCourse={handleAddCourse} 
        />
      )}

      {state.activeView === 'COURSE_PLAYER' && selectedCourse && (
        <CoursePlayer 
          course={selectedCourse} 
          completedLessonIds={state.currentUser?.completedLessons || []}
          onBack={() => handleNavigate('MY_COURSES')}
          onCompleteLesson={handleCompleteLesson}
        />
      )}
    </Layout>
  );
};

export default App;
