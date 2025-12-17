
import { Course, User } from './types';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Edición Cinematográfica en Premiere Pro',
    instructor: 'Alex Rivera',
    thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800',
    category: 'Cine',
    description: 'Aprende las técnicas narrativas que usan los editores de Hollywood para contar historias impactantes.',
    price: 49.99,
    level: 'Intermedio',
    lessons: [
      { id: 'l1', title: 'Introducción al Workflow', duration: '12:00', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Cómo organizar tus archivos.' },
      { id: 'l2', title: 'Teoría del Color', duration: '45:00', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Psicología del color en el cine.' }
    ]
  },
  {
    id: 'c2',
    title: 'After Effects: Motion Graphics 101',
    instructor: 'Sofia Lens',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800',
    category: 'VFX',
    description: 'Domina las capas, máscaras y expresiones para crear animaciones de nivel profesional.',
    price: 59.99,
    level: 'Básico',
    lessons: [
      { id: 'l3', title: 'Interfaz y Capas', duration: '20:00', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Primeros pasos en AE.' }
    ]
  },
  {
    id: 'c3',
    title: 'Color Grading Pro con DaVinci Resolve',
    instructor: 'Marc Torres',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    category: 'Color',
    description: 'El estándar de la industria para corrección de color y etalonaje digital.',
    price: 89.99,
    level: 'Avanzado',
    lessons: [
      { id: 'l4', title: 'Nodos y Curvas', duration: '35:00', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Control total de la imagen.' }
    ]
  }
];

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Diego Pérez',
  email: 'diego@editmaster.com',
  role: 'USER',
  avatar: 'https://i.pravatar.cc/150?u=diego',
  enrolledCourses: ['c1'],
  progress: { 'c1': 50 },
  completedLessons: ['l1']
};

export const MOCK_ADMIN: User = {
  id: 'a1',
  name: 'Administrador Master',
  email: 'admin@editmaster.com',
  role: 'ADMIN',
  avatar: 'https://i.pravatar.cc/150?u=admin',
  enrolledCourses: [],
  progress: {},
  completedLessons: []
};
