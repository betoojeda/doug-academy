
import React, { useState, useEffect } from 'react';
import { User, Course, AppState } from './types';
import { db } from './db';
import Layout from './components/Layout';
import CourseCard from './components/CourseCard';
import CoursePlayer from './components/CoursePlayer';
import AdminDashboard from './components/AdminDashboard';
import AuthForm from './components/AuthForm';
import { Sparkles, Trophy, BookOpen, Play, CheckCircle } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    currentUser: null, 
    courses: db.getCourses(),
    activeView: 'LANDING',
    selectedCourseId: null,
  });

  const [showAuth, setShowAuth] = useState(false);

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

  const selectedCourse = state.courses.find(c => c.id === state.selectedCourseId);

  return (
    <Layout 
      user={state.currentUser} 
      activeView={state.activeView} 
      onNavigate={handleNavigate}
      onLogout={handleLogout}
      onSwitchRole={handleSwitchRole}
      onAuthClick={() => setShowAuth(true)}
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
          {/* Hero Section */}
          <section className="relative h-[500px] rounded-[3.5rem] overflow-hidden group shadow-2xl border border-white/5">
            <img 
              src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1600" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent flex items-center p-8 md:p-20">
              <div className="max-w-2xl space-y-8">
                <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest border border-indigo-500/30 backdrop-blur-md">
                  <Sparkles size={14} /> Nueva Metodología Douglas Zapata
                </div>
                <h1 className="text-6xl md:text-8xl font-black font-outfit leading-[0.95] tracking-tighter text-white">
                  Edita como un <br /> <span className="gradient-text">Profesional</span>
                </h1>
                <p className="text-xl text-slate-300 leading-relaxed max-w-lg font-medium opacity-90">
                  Aprende el flujo de trabajo real detrás de las producciones más impactantes. Sin rodeos, directo a la creación.
                </p>
                <div className="flex flex-wrap gap-5 pt-6">
                  <button 
                    onClick={() => !state.currentUser ? setShowAuth(true) : handleNavigate('MY_COURSES')}
                    className="bg-indigo-600 text-white px-12 py-5 rounded-[2rem] font-bold shadow-2xl shadow-indigo-600/40 transition-all hover:scale-105 hover:bg-indigo-500 flex items-center gap-3"
                  >
                    {state.currentUser ? 'Ir a mis Cursos' : 'Comienza Gratis'}
                    <Play size={20} fill="currentColor" />
                  </button>
                  <div className="flex -space-x-3 items-center ml-4">
                     {[1,2,3,4].map(i => (
                       <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-10 h-10 rounded-full border-2 border-slate-900" />
                     ))}
                     <span className="ml-6 text-sm text-slate-400 font-bold">+2k alumnos</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-4">
            {[
              { label: 'Cursos Activos', val: '15+' },
              { label: 'Horas de Video', val: '200h' },
              { label: 'Satisfacción', val: '98%' },
              { label: 'Proyectos Reales', val: '50+' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-black font-outfit text-white">{stat.val}</p>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Catalog */}
          <section className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
               <div>
                 <h2 className="text-4xl font-black font-outfit tracking-tight text-white">Formación Exclusiva</h2>
                 <p className="text-slate-400 mt-2 text-lg">Cursos diseñados para transformar tu visión creativa.</p>
               </div>
               <div className="flex p-1 bg-white/5 rounded-2xl border border-white/5">
                  <button className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20">Todos</button>
                  <button className="px-6 py-2.5 rounded-xl text-slate-400 text-xs font-black uppercase tracking-widest hover:text-white transition-all">Edición</button>
                  <button className="px-6 py-2.5 rounded-xl text-slate-400 text-xs font-black uppercase tracking-widest hover:text-white transition-all">Color</button>
               </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {state.courses.map(course => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  onClick={() => handleEnroll(course.id)} 
                />
              ))}
            </div>
          </section>
        </div>
      )}

      {state.activeView === 'MY_COURSES' && (
        <div className="space-y-10 animate-in slide-in-from-left-4 duration-500 pb-20">
          <div className="flex items-center justify-between bg-white/[0.03] p-12 rounded-[3.5rem] border border-white/10 shadow-inner">
             <div className="space-y-3">
               <h2 className="text-5xl font-black font-outfit text-white leading-tight tracking-tighter">Mi Dashboard</h2>
               <p className="text-slate-400 text-xl font-medium">Bienvenido de nuevo, <span className="text-indigo-400 font-bold">{state.currentUser?.name}</span>.</p>
             </div>
             <div className="hidden lg:flex gap-16">
                <div className="text-center">
                  <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black mb-2">Completado</p>
                  <p className="text-4xl font-black font-outfit text-white">{state.currentUser?.completedLessons.length}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black mb-2">Puntos XP</p>
                  <p className="text-4xl font-black font-outfit text-indigo-400">{(state.currentUser?.completedLessons.length || 0) * 100}</p>
                </div>
             </div>
          </div>

          {!state.currentUser?.enrolledCourses.length ? (
            <div className="text-center py-32 glass rounded-[3.5rem] border-dashed border-2 border-white/10">
              <BookOpen className="mx-auto text-slate-700 mb-6" size={80} />
              <p className="text-slate-300 text-2xl font-black font-outfit tracking-tight">Tu estantería está vacía</p>
              <p className="text-slate-500 mt-2 font-medium">Elige un curso del catálogo para empezar tu viaje.</p>
              <button 
                onClick={() => handleNavigate('LANDING')}
                className="mt-10 bg-white text-slate-950 px-10 py-4 rounded-2xl font-bold hover:bg-indigo-50 transition-all shadow-xl"
              >
                Explorar Cursos
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {state.courses
                .filter(c => state.currentUser?.enrolledCourses.includes(c.id))
                .map(course => (
                  <CourseCard 
                    key={course.id} 
                    course={course} 
                    progress={state.currentUser?.progress[course.id] || 0}
                    onClick={() => handleEnroll(course.id)} 
                  />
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
