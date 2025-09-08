import React, { useState } from 'react';
import { Search, Plus, QrCode, MessageCircle, Users, Phone, Mail } from 'lucide-react';
import { FilterSelect } from './ui/FilterSelect';
import { StudentsTable } from './ui/StudentsTable';

export const Students: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddStudent, setShowAddStudent] = useState(false);

  const classes = [
    { value: 'all', label: 'جميع الفصول' },
    { value: 'grade3', label: 'الصف الثالث الثانوي' },
    { value: 'grade2', label: 'الصف الثاني الثانوي' },
    { value: 'grade1', label: 'الصف الأول الثانوي' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة الطلاب</h1>
          <p className="text-gray-600 mt-1">معلومات وبيانات الطلاب المسجلين</p>
        </div>
        <button 
          onClick={() => setShowAddStudent(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
        >
          <Plus className="w-4 h-4" />
          إضافة طالب جديد
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-sm text-gray-600">إجمالي الطلاب</p>
              <p className="text-2xl font-bold text-gray-900">156</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-sm text-gray-600">الثالث الثانوي</p>
              <p className="text-2xl font-bold text-gray-900">58</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-purple-600" />
            <div>
              <p className="text-sm text-gray-600">الثاني الثانوي</p>
              <p className="text-2xl font-bold text-gray-900">52</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-orange-600" />
            <div>
              <p className="text-sm text-gray-600">الأول الثانوي</p>
              <p className="text-2xl font-bold text-gray-900">46</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="البحث عن طالب..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pr-10 pl-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <FilterSelect
            options={classes}
            value={selectedClass}
            onChange={setSelectedClass}
            placeholder="اختيار الفصل"
            icon={Users}
          />
        </div>

        <StudentsTable 
          selectedClass={selectedClass}
          searchTerm={searchTerm}
        />
      </div>
    </div>
  );
};