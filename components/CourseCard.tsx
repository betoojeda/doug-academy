
import React from 'react';
import { Course } from '../types';
import { Play, Star, Clock, BarChart } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  onClick: () => void;
  progress?: number;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onClick, progress }) => {
  return (
    <div 
      onClick={onClick}
      className="group relative glass rounded-3xl overflow-hidden hover:scale-[1.02] transition-all cursor-pointer border border-white/10 hover:border-indigo-500/50 shadow-xl"
    >
      <div className="relative aspect-video">
        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex items-end p-4">
          <div className="bg-indigo-600/90 text-white text-xs px-2 py-1 rounded-md font-bold uppercase tracking-wider">
            {course.category}
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
           <div className="bg-white text-slate-950 p-4 rounded-full shadow-2xl scale-90 group-hover:scale-100 transition-transform">
             <Play fill="currentColor" size={24} />
           </div>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-lg font-bold font-outfit mb-2 line-clamp-1 leading-tight group-hover:text-indigo-400 transition-colors">
          {course.title}
        </h3>
        <p className="text-slate-400 text-sm mb-4 line-clamp-2">
          {course.description}
        </p>

        <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
          <div className="flex items-center gap-1">
            <BarChart size={14} className="text-indigo-400" />
            {course.level}
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} className="text-indigo-400" />
            {course.lessons.length} lecciones
          </div>
          <div className="flex items-center gap-1 text-yellow-400">
            <Star size={14} fill="currentColor" />
            4.8
          </div>
        </div>

        {progress !== undefined && (
          <div className="mt-4">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400">Progreso</span>
              <span className="text-indigo-400 font-bold">{progress}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500" 
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {progress === undefined && (
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xl font-bold text-white">${course.price}</span>
            <button className="text-sm font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
              Ver detalles
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseCard;
