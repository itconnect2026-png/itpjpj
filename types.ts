
export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
  category: string;
}

export interface TeacherInfo {
  fullName: string;
  department: string;
  position: string;
  specialDuties: string;
  education: string;
  experience: string;
  imageUrl: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
}

export interface Semester {
  id: string;
  term: string; // e.g., 1/2567
  subjects: Subject[];
}

export interface LessonPlan {
  id: string;
  title: string;
  subjectCode: string;
  description: string;
  fileUrl: string;
}

export enum ViewMode {
  HOME = 'home',
  TEACHER = 'teacher',
  SUBJECTS = 'subjects',
  LESSON_PLANS = 'lesson_plans',
  ADMIN = 'admin'
}

export enum AdminTab {
  PORTFOLIO = 'portfolio',
  TEACHER = 'teacher',
  SUBJECTS = 'subjects',
  LESSON_PLANS = 'lesson_plans'
}
