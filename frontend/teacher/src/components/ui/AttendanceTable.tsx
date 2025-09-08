import React, { useState } from 'react';
import { Check, X, QrCode, MessageCircle } from 'lucide-react';
import { getClassLabel } from '../../utils/gradeUtils';

interface AttendanceTableProps {
  selectedClass: string;
  selectedDate: string;
  searchTerm: string;
}

interface Student {
  id: string;
  name: string;
  class: string;
  code: string;
  status: 'present' | 'absent' | 'late';
}

export const AttendanceTable: React.FC<AttendanceTableProps> = ({
  selectedClass,
  selectedDate,
  searchTerm
}) => {
  const [students, setStudents] = useState<Student[]>([
    { id: '1', name: 'أحمد محمد علي', class: 'grade3-sec', code: 'ST001', status: 'present' },
    { id: '2', name: 'فاطمة أحمد حسن', class: 'grade3-sec', code: 'ST002', status: 'present' },
    { id: '3', name: 'محمد عبدالله', class: 'grade2-sec', code: 'ST003', status: 'absent' },
    { id: '4', name: 'نور محمود', class: 'grade2-sec', code: 'ST004', status: 'late' },
    { id: '5', name: 'يوسف خالد', class: 'grade1-sec', code: 'ST005', status: 'present' },
    { id: '6', name: 'مريم سعد', class: 'grade1-sec', code: 'ST006', status: 'present' },
    { id: '7', name: 'علي حسن', class: 'grade3-prep', code: 'ST007', status: 'present' },
    { id: '8', name: 'سارة محمود', class: 'grade2-prep', code: 'ST008', status: 'absent' },
    { id: '9', name: 'كريم أحمد', class: 'grade1-prep', code: 'ST009', status: 'present' },
  ]);

  const filteredStudents = students.filter(student => {
    const matchesClass = selectedClass === 'all' || student.class === selectedClass;
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.code.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesClass && matchesSearch;
  });

  const updateAttendance = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setStudents(prev => prev.map(student =>
      student.id === studentId ? { ...student, status } : student
    ));
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'present':
        return <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs px-2 py-1 rounded-full">حاضر</span>;
      case 'absent':
        return <span className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs px-2 py-1 rounded-full">غائب</span>;
      case 'late':
        return <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs px-2 py-1 rounded-full">متأخر</span>;
      default:
        return null;
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            <th className="text-right py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">الطالب</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">الكود</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">الصف</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">الحالة</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((student) => (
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
                {getStatusBadge(student.status)}
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => updateAttendance(student.id, 'present')}
                    className={`p-2 rounded-lg transition-colors duration-200 ${
                      student.status === 'present' 
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                        : 'hover:bg-green-50 dark:hover:bg-green-900/20 text-gray-400 hover:text-green-600 dark:hover:text-green-400'
                    }`}
                    title="حاضر"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={() => updateAttendance(student.id, 'absent')}
                    className={`p-2 rounded-lg transition-colors duration-200 ${
                      student.status === 'absent' 
                        ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' 
                        : 'hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-600 dark:hover:text-red-400'
                    }`}
                    title="غائب"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <button
                    className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg transition-colors duration-200"
                    title="عرض QR Code"
                  >
                    <QrCode className="w-4 h-4" />
                  </button>

                  <button
                    className="p-2 hover:bg-green-50 dark:hover:bg-green-900/20 text-gray-400 hover:text-green-600 dark:hover:text-green-400 rounded-lg transition-colors duration-200"
                    title="إرسال واتساب"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {filteredStudents.length === 0 && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          لا توجد نتائج للبحث الحالي
        </div>
      )}
    </div>
  );
};