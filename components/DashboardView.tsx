import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, BookOpen, Clock, AlertTriangle, Sparkles } from 'lucide-react';
import { Student, DashboardStats } from '../types';
import { generateDepartmentAnalysis } from '../services/geminiService';

interface DashboardViewProps {
  students: Student[];
}

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444'];

const DashboardView: React.FC<DashboardViewProps> = ({ students }) => {
  const [stats, setStats] = useState<DashboardStats>({
    totalStudents: 0,
    avgGPA: 0,
    avgAttendance: 0,
    activeCount: 0,
  });
  
  const [aiAnalysis, setAiAnalysis] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    const total = students.length;
    const active = students.filter(s => s.status === 'Active').length;
    const gpaSum = students.reduce((acc, s) => acc + s.gpa, 0);
    const attSum = students.reduce((acc, s) => acc + s.attendance, 0);

    setStats({
      totalStudents: total,
      activeCount: active,
      avgGPA: total ? parseFloat((gpaSum / total).toFixed(2)) : 0,
      avgAttendance: total ? Math.round(attSum / total) : 0,
    });
  }, [students]);

  const handleAiAnalysis = async () => {
    setLoadingAi(true);
    const result = await generateDepartmentAnalysis(students);
    setAiAnalysis(result);
    setLoadingAi(false);
  };

  // Prepare Chart Data
  const deptData = students.reduce((acc: any[], student) => {
    const existing = acc.find(d => d.name === student.department);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ name: student.department, count: 1 });
    }
    return acc;
  }, []);

  const performanceData = students.map(s => ({
    name: s.firstName,
    gpa: s.gpa,
  })).slice(0, 10); // Show top 10 for brevity

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>
          <p className="text-slate-500">Welcome back, here's what's happening today.</p>
        </div>
        <button 
            onClick={handleAiAnalysis}
            disabled={loadingAi}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
        >
            <Sparkles className="w-4 h-4" />
            {loadingAi ? 'Analyzing...' : 'AI Strategic Insight'}
        </button>
      </div>

      {aiAnalysis && (
        <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-lg flex gap-3 text-indigo-900 shadow-sm">
            <Sparkles className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
                <h4 className="font-semibold text-sm mb-1 uppercase tracking-wide text-indigo-700">AI Analysis</h4>
                <p className="text-sm leading-relaxed">{aiAnalysis}</p>
            </div>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Total Students" value={stats.totalStudents} icon={Users} color="text-blue-600" bg="bg-blue-50" />
        <KpiCard title="Avg. GPA" value={stats.avgGPA} icon={BookOpen} color="text-green-600" bg="bg-green-50" />
        <KpiCard title="Avg. Attendance" value={`${stats.avgAttendance}%`} icon={Clock} color="text-purple-600" bg="bg-purple-50" />
        <KpiCard title="At Risk" value={students.filter(s => s.gpa < 2.5).length} icon={AlertTriangle} color="text-red-600" bg="bg-red-50" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Department Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deptData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="count"
                >
                  {deptData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2 flex-wrap">
              {deptData.map((entry, index) => (
                  <div key={entry.name} className="flex items-center gap-2 text-xs text-slate-600">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                      {entry.name} ({entry.count})
                  </div>
              ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Top 10 Performance (GPA)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} interval={0} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} domain={[0, 4]} />
                <Tooltip 
                    cursor={{fill: '#f1f5f9'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="gpa" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

const KpiCard = ({ title, value, icon: Icon, color, bg }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between transition-transform hover:-translate-y-1">
    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
    </div>
    <div className={`p-3 rounded-lg ${bg}`}>
      <Icon className={`w-6 h-6 ${color}`} />
    </div>
  </div>
);

export default DashboardView;