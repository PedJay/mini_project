import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import StudentDirectory from './components/StudentDirectory';
import { ViewState, Student, StudentStatus } from './types';

// Initial Mock Data
const INITIAL_STUDENTS: Student[] = [
  { id: '1', firstName: 'Alice', lastName: 'Johnson', email: 'alice.j@edunova.edu', department: 'Computer Science', enrollmentDate: '2023-09-01', gpa: 3.8, attendance: 95, status: StudentStatus.Active, avatarUrl: 'https://picsum.photos/200/200?random=1' },
  { id: '2', firstName: 'Michael', lastName: 'Chen', email: 'm.chen@edunova.edu', department: 'Engineering', enrollmentDate: '2023-09-01', gpa: 3.2, attendance: 88, status: StudentStatus.Active, avatarUrl: 'https://picsum.photos/200/200?random=2' },
  { id: '3', firstName: 'Sarah', lastName: 'Williams', email: 'sarah.w@edunova.edu', department: 'Arts', enrollmentDate: '2022-09-01', gpa: 3.9, attendance: 92, status: StudentStatus.Active, avatarUrl: 'https://picsum.photos/200/200?random=3' },
  { id: '4', firstName: 'James', lastName: 'Rodriguez', email: 'j.rod@edunova.edu', department: 'Computer Science', enrollmentDate: '2024-01-15', gpa: 2.4, attendance: 65, status: StudentStatus.Probation, avatarUrl: 'https://picsum.photos/200/200?random=4' },
  { id: '5', firstName: 'Emily', lastName: 'Davis', email: 'emily.d@edunova.edu', department: 'Business', enrollmentDate: '2023-09-01', gpa: 3.5, attendance: 90, status: StudentStatus.Active, avatarUrl: 'https://picsum.photos/200/200?random=5' },
  { id: '6', firstName: 'David', lastName: 'Miller', email: 'david.m@edunova.edu', department: 'Engineering', enrollmentDate: '2021-09-01', gpa: 4.0, attendance: 98, status: StudentStatus.Graduated, avatarUrl: 'https://picsum.photos/200/200?random=6' },
  { id: '7', firstName: 'Jessica', lastName: 'Wilson', email: 'jess.w@edunova.edu', department: 'Arts', enrollmentDate: '2023-09-01', gpa: 2.8, attendance: 75, status: StudentStatus.Active, avatarUrl: 'https://picsum.photos/200/200?random=7' },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView students={students} />;
      case 'students':
        return <StudentDirectory students={students} setStudents={setStudents} />;
      case 'settings':
        return (
          <div className="flex flex-col items-center justify-center h-[50vh] text-slate-400">
             <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200 text-center max-w-md">
                <h3 className="text-lg font-semibold text-slate-800 mb-2">Settings Panel</h3>
                <p>System configuration is restricted to administrators.</p>
             </div>
          </div>
        );
      default:
        return <DashboardView students={students} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;