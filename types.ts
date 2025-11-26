export enum StudentStatus {
  Active = 'Active',
  Inactive = 'Inactive',
  Graduated = 'Graduated',
  Probation = 'Probation'
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  enrollmentDate: string;
  gpa: number;
  attendance: number; // Percentage 0-100
  status: StudentStatus;
  avatarUrl: string;
}

export interface DashboardStats {
  totalStudents: number;
  avgGPA: number;
  avgAttendance: number;
  activeCount: number;
}

export type ViewState = 'dashboard' | 'students' | 'settings';
