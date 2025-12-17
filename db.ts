
import { User, Course } from './types';
import { INITIAL_COURSES, MOCK_USER, MOCK_ADMIN } from './constants';

/**
 * SERVICIO DE PERSISTENCIA (MOCK BACKEND)
 * 
 * Este archivo actúa como el puente entre el Frontend y el Almacenamiento.
 * Actualmente usa localStorage para simular una base de datos.
 * 
 * PARA CONECTAR CON TU BACKEND JAVA (Spring Boot / Docker):
 * 1. Crea una API REST en Java.
 * 2. Sustituye los métodos de este objeto 'db' por llamadas fetch().
 *    Ejemplo:
 *    getCourses: async () => {
 *       const res = await fetch('http://tu-servidor-java:8080/api/courses');
 *       return res.json();
 *    }
 */

const USERS_KEY = 'douglaszapata_users';
const COURSES_KEY = 'douglaszapata_courses';

export const db = {
  // Obtener todos los usuarios (En un backend real, esto se manejaría por sesión o Auth)
  getUsers: (): User[] => {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [MOCK_USER, MOCK_ADMIN];
  },

  // Guardar/Actualizar usuario (Idealmente una llamada PUT/POST a tu API Java)
  saveUser: (user: User) => {
    const users = db.getUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index > -1) users[index] = user;
    else users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  // Obtener catálogo de cursos (Llamada GET a /api/courses en Java)
  getCourses: (): Course[] => {
    const data = localStorage.getItem(COURSES_KEY);
    return data ? JSON.parse(data) : INITIAL_COURSES;
  },

  // Crear nuevo curso (Llamada POST a /api/courses en Java por perfil ADMIN)
  saveCourse: (course: Course) => {
    const courses = db.getCourses();
    courses.unshift(course);
    localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
  }
};
