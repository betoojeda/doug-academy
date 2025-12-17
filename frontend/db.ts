
import { User, Course } from './types';
import { INITIAL_COURSES, MOCK_USER, MOCK_ADMIN } from './constants';

const USERS_KEY = 'douglaszapata_users';
const COURSES_KEY = 'douglaszapata_courses';

// URL de tu API Java en Docker
const API_BASE_URL = 'http://localhost:8080/api';

export const db = {
  getUsers: (): User[] => {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [MOCK_USER, MOCK_ADMIN];
  },

  saveUser: (user: User) => {
    const users = db.getUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index > -1) users[index] = user;
    else users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  getCourses: (): Course[] => {
    const data = localStorage.getItem(COURSES_KEY);
    return data ? JSON.parse(data) : INITIAL_COURSES;
  },

  saveCourse: (course: Course) => {
    const courses = db.getCourses();
    courses.unshift(course);
    localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
  }
};
