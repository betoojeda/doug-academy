
export type Role = 'ADMIN' | 'USER';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Para la simulación de login
  role: Role;
  avatar: string;
  enrolledCourses: string[]; 
  progress: Record<string, number>; 
  completedLessons: string[]; 
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  description: string;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  thumbnail: string;
  category: string;
  description: string;
  price: number;
  lessons: Lesson[];
  level: 'Básico' | 'Intermedio' | 'Avanzado';
}

export interface AppState {
  currentUser: User | null;
  courses: Course[];
  activeView: 'LANDING' | 'MY_COURSES' | 'ADMIN_DASHBOARD' | 'COURSE_PLAYER' | 'AUTH';
  selectedCourseId: string | null;
}
