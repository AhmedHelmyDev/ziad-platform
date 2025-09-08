import React, { useState } from 'react';
import { Search, Filter, Calendar, Users, Download } from 'lucide-react';
import { FilterSelect } from './ui/FilterSelect';
import { AttendanceTable } from './ui/AttendanceTable';
import { gradeOptions } from '../utils/gradeUtils';

export const Attendance: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">الحضور والغياب</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">تسجيل ومتابعة حضور الطلاب</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200">
          <Download className="w-4 h-4" />
          تصدير التقرير
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="البحث عن طالب..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pr-10 pl-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          
          <FilterSelect
            options={gradeOptions}
            value={selectedClass}
            onChange={setSelectedClass}
            placeholder="اختيار الفصل"
            icon={Users}
          />
          
          <div className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800">
            <Calendar className="w-5 h-5 text-gray-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border-none focus:outline-none bg-transparent text-gray-900 dark:text-white"
            />
          </div>
        </div>

        <AttendanceTable 
          selectedClass={selectedClass}
          selectedDate={selectedDate}
          searchTerm={searchTerm}
        />
      </div>
    </div>
  );
};