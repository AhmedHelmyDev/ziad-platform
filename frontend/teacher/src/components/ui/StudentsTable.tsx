import React, { useState } from 'react';
import { QrCode, MessageCircle, Edit3, Phone, Mail, Trash2 } from 'lucide-react';

interface StudentsTableProps {
  selectedClass: string;
  searchTerm: string;
}

interface Student {
  id: string;
  name: string;
  class: string;
  code: string;
  phone: string;
  email: string;
  parentPhone: string;
  enrollDate: string;
}

export const StudentsTable: React.FC<StudentsTableProps> = ({
  selectedClass,
  searchTerm
}) => {
  const [students, setStudents] = useState<Student[]>([
    {
      id: '1',
      name: 'أحمد محمد علي',
      class: 'grade3',
      code: 'ST001',
      phone: '01234567890',
      email: 'ahmed@example.com',
      parentPhone: '01987654321',
      enrollDate: '2024-09-01'
    },
    {
      id: '2',
      name: 'فاطمة أحمد حسن',
      class: 'grade3',
      code: 'ST002',
      phone: '01234567891',
      email: 'fatma@example.com',
      parentPhone: '01987654322',
      enrollDate: '2024-09-01'
    },
    {
      id: '3',
      name: 'محمد عبدالله',
      class: 'grade2',
      code: 'ST003',
      phone: '01234567892',
      email: 'mohamed@example.com',
      parentPhone: '01987654323',
      enrollDate: '2024-09-15'
    },
    {
      id: '4',
      name: 'نور محمود',
      class: 'grade2',
      code: 'ST004',
      phone: '01234567893',
      email: 'nour@example.com',
      parentPhone: '01987654324',
      enrollDate: '2024-09-15'
    },
    {
      id: '5',
      name: 'يوسف خالد',
      class: 'grade1',
      code: 'ST005',
      phone: '01234567894',
      email: 'youssef@example.com',
      parentPhone: '01987654325',
      enrollDate: '2024-10-01'
    },
    {
      id: '6',
      name: 'مريم سعد',
      class: 'grade1',
      code: 'ST006',
      phone: '01234567895',
      email: 'mariam@example.com',
      parentPhone: '01987654326',
      enrollDate: '2024-10-01'
    },
  ]);

  const filteredStudents = students.filter(student => {
    const matchesClass = selectedClass === 'all' || student.class === selectedClass;
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.phone.includes(searchTerm) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesClass && matchesSearch;
  });

  const getClassLabel = (classCode: string) => {
    switch (classCode) {
      case 'grade3': return 'الثالث الثانوي';
      case 'grade2': return 'الثاني الثانوي';
      case 'grade1': return 'الأول الثانوي';
      default: return classCode;
    }
  };

  const deleteStudent = (studentId: string) => {
    setStudents(prev => prev.filter(student => student.id !== studentId));
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-right py-3 px-4 font-semibold text-gray-700">الطالب</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700">الكود</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700">الصف</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">البيانات</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">تاريخ التسجيل</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150">
              <td className="py-4 px-4">
                <div className="font-medium text-gray-900">{student.name}</div>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm font-mono text-gray-600 bg-gray-100 px-2 py-1 rounded">
                  {student.code}
                </span>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm text-gray-600">{getClassLabel(student.class)}</span>
              </td>
              <td className="py-4 px-4 text-center">
                <div className="flex items-center justify-center gap-3 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    <span>{student.phone}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Mail className="w-3 h-3" />
                    <span>{student.email}</span>
                  </div>
                </div>
              </td>
              <td className="py-4 px-4 text-center">
                <span className="text-sm text-gray-600">
                  {new Date(student.enrollDate).toLocaleDateString('ar-EG')}
                </span>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center justify-center gap-2">
                  <button
                    className="p-2 hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-lg transition-colors duration-200"
                    title="عرض QR Code"
                  >
                    <QrCode className="w-4 h-4" />
                  </button>
                  
                  <button
                    className="p-2 hover:bg-green-50 text-gray-400 hover:text-green-600 rounded-lg transition-colors duration-200"
                    title="إرسال واتساب"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>

                  <button
                    className="p-2 hover:bg-yellow-50 text-gray-400 hover:text-yellow-600 rounded-lg transition-colors duration-200"
                    title="تعديل البيانات"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => deleteStudent(student.id)}
                    className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-600 rounded-lg transition-colors duration-200"
                    title="حذف الطالب"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {filteredStudents.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          لا توجد نتائج للبحث الحالي
        </div>
      )}
    </div>
  );
};