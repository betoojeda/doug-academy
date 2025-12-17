
import React, { useState } from 'react';
import { Course, Lesson } from '../types';
import { Plus, Video, Trash2, Wand2, Loader2, Save } from 'lucide-react';
import { generateCourseOutline } from '../geminiService';

interface AdminDashboardProps {
  onAddCourse: (course: Course) => void;
  existingCourses: Course[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onAddCourse, existingCourses }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [loadingAI, setLoadingAI] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Edición',
    level: 'Básico',
    price: '0'
  });
  const [lessons, setLessons] = useState<Partial<Lesson>[]>([]);

  const handleUseAI = async () => {
    if (!formData.title || !formData.description) return alert("Ingresa título y descripción para usar la IA.");
    setLoadingAI(true);
    const result = await generateCourseOutline(formData.title, formData.description);
    if (result && result.lessons) {
      setLessons(result.lessons.map((l: any, i: number) => ({
        id: `l-temp-${Date.now()}-${i}`,
        title: l.title,
        duration: l.duration,
        description: l.description,
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
      })));
    }
    setLoadingAI(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newCourse: Course = {
      id: `c-${Date.now()}`,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      level: formData.level as any,
      price: parseFloat(formData.price),
      instructor: 'Admin',
      thumbnail: `https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800&seed=${formData.title}`,
      lessons: lessons as Lesson[]
    };
    onAddCourse(newCourse);
    setIsAdding(false);
    setFormData({ title: '', description: '', category: 'Edición', level: 'Básico', price: '0' });
    setLessons([]);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold font-outfit">Panel de Control</h2>
          <p className="text-slate-400">Gestiona tus contenidos y sube nuevos cursos.</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-500/20 transition-all"
        >
          {isAdding ? 'Cerrar' : <><Plus size={20} /> Crear Nuevo Curso</>}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="glass p-8 rounded-3xl border border-indigo-500/20 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Título del Curso</label>
                <input 
                  required
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none transition-all"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  placeholder="Ej: Masterclass de Color Grading"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Descripción</label>
                <textarea 
                  required
                  rows={4}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none transition-all resize-none"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  placeholder="Cuéntanos de qué trata el curso..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Nivel</label>
                  <select 
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none transition-all"
                    value={formData.level}
                    onChange={e => setFormData({...formData, level: e.target.value})}
                  >
                    <option>Básico</option>
                    <option>Intermedio</option>
                    <option>Avanzado</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Precio ($)</label>
                  <input 
                    type="number"
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none transition-all"
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-slate-400">Lecciones ({lessons.length})</label>
                <button 
                  type="button"
                  onClick={handleUseAI}
                  disabled={loadingAI}
                  className={`flex items-center gap-2 text-xs font-bold transition-all ${
                    loadingAI ? 'text-purple-300' : 'text-purple-400 hover:text-purple-300'
                  } disabled:opacity-50`}
                >
                  {loadingAI ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      <span>Generando temario con IA...</span>
                    </>
                  ) : (
                    <>
                      <Wand2 size={14} />
                      <span>Sugerir con IA</span>
                    </>
                  )}
                </button>
              </div>
              
              <div className="max-h-[300px] overflow-y-auto space-y-2 pr-2">
                {lessons.map((lesson, idx) => (
                  <div key={lesson.id} className="bg-slate-900/50 p-3 rounded-xl border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">
                        {idx + 1}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{lesson.title}</p>
                        <p className="text-xs text-slate-500">{lesson.duration}</p>
                      </div>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => setLessons(lessons.filter(l => l.id !== lesson.id))}
                      className="text-slate-600 hover:text-red-400 p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <button 
                type="button"
                onClick={() => setLessons([...lessons, { id: Date.now().toString(), title: 'Nueva Lección', duration: '10:00', videoUrl: '', description: '' }])}
                className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-white/10 rounded-xl text-slate-400 hover:border-indigo-500/50 hover:text-indigo-400 transition-all text-sm font-medium"
              >
                <Plus size={16} /> Agregar lección manual
              </button>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-white/10">
            <button 
              type="submit"
              disabled={loadingAI}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-indigo-500/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={20} /> Guardar Curso
            </button>
          </div>
        </form>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {existingCourses.map(course => (
          <div key={course.id} className="relative group">
            <div className="absolute inset-0 bg-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl -z-10 blur-xl"></div>
             <div className="glass p-4 rounded-3xl border border-white/10">
                <img src={course.thumbnail} className="w-full aspect-video object-cover rounded-2xl mb-4" />
                <h4 className="font-bold text-lg mb-1">{course.title}</h4>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Video size={14}/> {course.lessons.length}</span>
                  <span className="bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-full">{course.level}</span>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
