
import React, { useState } from 'react';
import { Course, Lesson } from '../types';
import { ChevronLeft, CheckCircle, Play, Lock, ChevronRight } from 'lucide-react';

interface CoursePlayerProps {
  course: Course;
  completedLessonIds: string[];
  onBack: () => void;
  onCompleteLesson: (lessonId: string) => void;
}

const CoursePlayer: React.FC<CoursePlayerProps> = ({ course, completedLessonIds, onBack, onCompleteLesson }) => {
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const activeLesson = course.lessons[activeLessonIndex];

  const handleToggleComplete = () => {
    onCompleteLesson(activeLesson.id);
  };

  const isCompleted = completedLessonIds.includes(activeLesson.id);

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col md:flex-row gap-6 animate-in zoom-in-95 duration-500">
      {/* Sidebar - Lessons List */}
      <div className="w-full md:w-80 glass rounded-3xl overflow-hidden flex flex-col border border-white/10 order-2 md:order-1">
        <div className="p-6 border-b border-white/10">
           <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm mb-4">
             <ChevronLeft size={16} /> Volver a cursos
           </button>
           <h2 className="font-bold font-outfit text-xl leading-tight">{course.title}</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {course.lessons.map((lesson, idx) => {
            const lessonCompleted = completedLessonIds.includes(lesson.id);
            const isActive = activeLessonIndex === idx;

            return (
              <button 
                key={lesson.id}
                onClick={() => setActiveLessonIndex(idx)}
                className={`w-full flex items-start gap-3 p-4 rounded-2xl transition-all ${
                  isActive ? 'bg-indigo-600 shadow-lg shadow-indigo-600/20' : 'hover:bg-white/5'
                }`}
              >
                <div className={`mt-1 ${lessonCompleted ? 'text-green-400' : 'text-slate-500'}`}>
                  {lessonCompleted ? <CheckCircle size={18} /> : <Play size={18} />}
                </div>
                <div className="text-left flex-1">
                  <p className={`text-sm font-bold ${isActive ? 'text-white' : 'text-slate-200'}`}>{lesson.title}</p>
                  <p className={`text-xs ${isActive ? 'text-indigo-200' : 'text-slate-500'}`}>{lesson.duration}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Player Area */}
      <div className="flex-1 flex flex-col gap-6 order-1 md:order-2">
        <div className="aspect-video glass rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative bg-black">
          <video 
            key={activeLesson.id}
            src={activeLesson.videoUrl} 
            className="w-full h-full object-contain"
            controls
            poster={course.thumbnail}
          />
        </div>

        <div className="glass p-8 rounded-3xl border border-white/10 flex-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2 block">Lección {activeLessonIndex + 1}</span>
              <h1 className="text-2xl font-bold font-outfit">{activeLesson.title}</h1>
            </div>
            <button 
              onClick={handleToggleComplete}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${
                isCompleted 
                  ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                  : 'bg-white text-slate-950 hover:scale-[1.02] shadow-lg'
              }`}
            >
              <CheckCircle size={20} />
              {isCompleted ? 'Completada' : 'Marcar como Completada'}
            </button>
          </div>
          
          <div className="prose prose-invert max-w-none text-slate-400">
            <p>{activeLesson.description || 'Sin descripción adicional para esta lección.'}</p>
          </div>

          <div className="mt-8 flex justify-between items-center pt-8 border-t border-white/5">
             <button 
                disabled={activeLessonIndex === 0}
                onClick={() => setActiveLessonIndex(prev => prev - 1)}
                className="flex items-center gap-2 text-slate-400 hover:text-white disabled:opacity-30 transition-all font-medium"
             >
               <ChevronLeft size={20} /> Anterior
             </button>
             <button 
                disabled={activeLessonIndex === course.lessons.length - 1}
                onClick={() => setActiveLessonIndex(prev => prev + 1)}
                className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 disabled:opacity-30 transition-all font-medium"
             >
               Siguiente <ChevronRight size={20} />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursePlayer;
