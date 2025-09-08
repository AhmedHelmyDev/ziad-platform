import React, { useState } from 'react';
import { Edit3, MessageCircle, BarChart3 } from 'lucide-react';
import { getClassLabel, getGradeColor } from '../../utils/gradeUtils';

interface GradesTableProps {
  selectedClass: string;
  selectedExam: string;
  searchTerm: string;
}

interface StudentGrade {
  id: string;
  name: string;
  class: string;
  code: string;
  quiz1: number;
  quiz2: number;
  quiz3: number;
  average: number;
}

export const GradesTable: React.FC<GradesTableProps> = ({
  selectedClass,
  selectedExam,
  searchTerm
}) => {
  const [grades, setGrades] = useState<StudentGrade[]>([
    { id: '1', name: 'أحمد محمد علي', class: 'grade3-sec', code: 'ST001', quiz1: 95, quiz2: 88, quiz3: 92, average: 91.7 },
    { id: '2', name: 'فاطمة أحمد حسن', class: 'grade3-sec', code: 'ST002', quiz1: 98, quiz2: 94, quiz3: 96, average: 96.0 },
    { id: '3', name: 'محمد عبدالله', class: 'grade2-sec', code: 'ST003', quiz1: 78, quiz2: 82, quiz3: 85, average: 81.7 },
    { id: '4', name: 'نور محمود', class: 'grade2-sec', code: 'ST004', quiz1: 88, quiz2: 90, quiz3: 87, average: 88.3 },
    { id: '5', name: 'يوسف خالد', class: 'grade1-sec', code: 'ST005', quiz1: 75, quiz2: 79, quiz3: 83, average: 79.0 },
    { id: '6', name: 'مريم سعد', class: 'grade1-sec', code: 'ST006', quiz1: 92, quiz2: 89, quiz3: 94, average: 91.7 },
    { id: '7', name: 'علي حسن', class: 'grade3-prep', code: 'ST007', quiz1: 85, quiz2: 87, quiz3: 89, average: 87.0 },
    { id: '8', name: 'سارة محمود', class: 'grade2-prep', code: 'ST008', quiz1: 91, quiz2: 88, quiz3: 93, average: 90.7 },
    { id: '9', name: 'كريم أحمد', class: 'grade1-prep', code: 'ST009', quiz1: 82, quiz2: 85, quiz3: 80, average: 82.3 },
  ]);

  const filteredGrades = grades.filter(student => {
    const matchesClass = selectedClass === 'all' || student.class === selectedClass;
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.code.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesClass && matchesSearch;
  });

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            <th className="text-right py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">الطالب</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">الكود</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">الصف</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">كويز 1</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">كويز 2</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">كويز 3</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">المتوسط</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {filteredGrades.map((student) => (
            <tr key={student.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150">
              <td className="py-4 px-4">
                <div className="font-medium text-gray-900 dark:text-white">{student.name}</div>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm font-mono text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                  {student.code}
                </span>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm text-gray-600 dark:text-gray-400">{getClassLabel(student.class)}</span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className={`px-2 py-1 rounded-full text-sm font-medium ${getGradeColor(student.quiz1)}`}>
                  {student.quiz1}
                </span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className={`px-2 py-1 rounded-full text-sm font-medium ${getGradeColor(student.quiz2)}`}>
                  {student.quiz2}
                </span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className={`px-2 py-1 rounded-full text-sm font-medium ${getGradeColor(student.quiz3)}`}>
                  {student.quiz3}
                </span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${getGradeColor(student.average)}`}>
                  {student.average.toFixed(1)}
                </span>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center justify-center gap-2">
                  <button
                    className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg transition-colors duration-200"
                    title="تعديل الدرجات"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  
                  <button
                    className="p-2 hover:bg-green-50 dark:hover:bg-green-900/20 text-gray-400 hover:text-green-600 dark:hover:text-green-400 rounded-lg transition-colors duration-200"
                    title="إرسال النتيجة"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>

                  <button
                    className="p-2 hover:bg-purple-50 dark:hover:bg-purple-900/20 text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 rounded-lg transition-colors duration-200"
                    title="عرض التفاصيل"
                  >
                    <BarChart3 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {filteredGrades.length === 0 && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          لا توجد نتائج للبحث الحالي
        </div>
      )}
    </div>
  );
};