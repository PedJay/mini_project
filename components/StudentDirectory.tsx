import React, { useState } from 'react';
import { Search, Plus, Filter, MoreHorizontal, Sparkles, X } from 'lucide-react';
import { Student, StudentStatus } from '../types';
import { generateStudentInsight } from '../services/geminiService';

interface StudentDirectoryProps {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
}

const StudentDirectory: React.FC<StudentDirectoryProps> = ({ students, setStudents }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [insight, setInsight] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const filteredStudents = students.filter(s => 
    s.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleGenerateInsight = async (student: Student) => {
    setSelectedStudent(student);
    setInsight(null);
    setIsGenerating(true);
    const result = await generateStudentInsight(student);
    setInsight(result);
    setIsGenerating(false);
  };

  const closeInsight = () => {
    setSelectedStudent(null);
    setInsight(null);
  };

  return (
    <div className="space-y-6 relative h-full">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search students..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 text-sm font-medium">
                <Filter className="w-4 h-4" />
                Filter
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium">
                <Plus className="w-4 h-4" />
                Add Student
            </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 font-medium">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">GPA</th>
                <th className="px-6 py-4">Attendance</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={student.avatarUrl} alt="" className="w-8 h-8 rounded-full bg-slate-200 object-cover" />
                      <div>
                        <p className="font-medium text-slate-900">{student.firstName} {student.lastName}</p>
                        <p className="text-xs text-slate-500">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{student.department}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={student.status} />
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-700">{student.gpa.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                            <div 
                                className={`h-full rounded-full ${student.attendance > 85 ? 'bg-green-500' : student.attendance > 70 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                                style={{ width: `${student.attendance}%` }}
                            ></div>
                        </div>
                        <span className="text-xs text-slate-500">{student.attendance}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                        <button 
                            onClick={() => handleGenerateInsight(student)}
                            className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors" 
                            title="Generate AI Insight"
                        >
                            <Sparkles className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors">
                            <MoreHorizontal className="w-4 h-4" />
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Insight Modal/Slide-over */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-100 rounded-lg">
                            <Sparkles className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-slate-900">AI Performance Review</h3>
                            <p className="text-xs text-slate-500">for {selectedStudent.firstName} {selectedStudent.lastName}</p>
                        </div>
                    </div>
                    <button onClick={closeInsight} className="text-slate-400 hover:text-slate-600">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6">
                    {isGenerating ? (
                        <div className="flex flex-col items-center justify-center py-8 space-y-4">
                            <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-sm text-slate-500 animate-pulse">Consulting Gemini knowledge base...</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                                {insight}
                            </div>
                            <div className="flex justify-end gap-2">
                                <button onClick={closeInsight} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg">Close</button>
                                <button onClick={() => window.print()} className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Export PDF</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

const StatusBadge = ({ status }: { status: StudentStatus }) => {
  const styles = {
    [StudentStatus.Active]: "bg-green-100 text-green-700 border-green-200",
    [StudentStatus.Inactive]: "bg-slate-100 text-slate-700 border-slate-200",
    [StudentStatus.Graduated]: "bg-blue-100 text-blue-700 border-blue-200",
    [StudentStatus.Probation]: "bg-red-100 text-red-700 border-red-200",
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}>
      {status}
    </span>
  );
};

export default StudentDirectory;