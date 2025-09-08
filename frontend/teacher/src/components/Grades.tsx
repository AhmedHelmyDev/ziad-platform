import React, { useState } from 'react';
import { Search, Plus, BookOpen, TrendingUp } from 'lucide-react';
import { FilterSelect } from './ui/FilterSelect';
import { GradesTable } from './ui/GradesTable';
import { CreateQuizModal } from './ui/CreateQuizModal';
import { gradeOptions } from '../utils/gradeUtils';

export const Grades: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedExam, setSelectedExam] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateQuiz, setShowCreateQuiz] = useState(false);

  const exams = [
    { value: 'all', label: 'جميع الامتحانات' },
    { value: 'quiz1', label: 'كويز الفيزياء #1' },
    { value: 'quiz2', label: 'امتحان الرياضيات' },
    { value: 'quiz3', label: 'كويز الكيمياء' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">الدرجات والتقييمات</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">إدارة درجات الطلاب والامتحانات</p>
        </div>
        <button 
          onClick={() => setShowCreateQuiz(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
        >
          <Plus className="w-4 h-4" />
          إنشاء امتحان جديد
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">متوسط الدرجات</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">85.2</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">أعلى درجة</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">98</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 dark:text-orange-400" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">الامتحانات النشطة</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">3</p>
            </div>
          </div>
        </div>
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
            icon={BookOpen}
          />
          
          <FilterSelect
            options={exams}
            value={selectedExam}
            onChange={setSelectedExam}
            placeholder="اختيار الامتحان"
            icon={BookOpen}
          />
        </div>

        <GradesTable 
          selectedClass={selectedClass}
          selectedExam={selectedExam}
          searchTerm={searchTerm}
        />
      </div>

      {showCreateQuiz && (
        <CreateQuizModal onClose={() => setShowCreateQuiz(false)} />
      )}
    </div>
  );
};