import React, { useState } from 'react';
import { Search, Upload, FileText, Download, Eye, Users } from 'lucide-react';
import { FilterSelect } from './ui/FilterSelect';
import { MaterialsTable } from './ui/MaterialsTable';

export const Materials: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);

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
          <h1 className="text-2xl font-bold text-gray-900">المذكرات والملفات</h1>
          <p className="text-gray-600 mt-1">إدارة المواد التعليمية للطلاب</p>
        </div>
        <button 
          onClick={() => setShowUploadModal(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
        >
          <Upload className="w-4 h-4" />
          رفع ملف جديد
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-sm text-gray-600">إجمالي الملفات</p>
              <p className="text-2xl font-bold text-gray-900">24</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <Download className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-sm text-gray-600">إجمالي التحميلات</p>
              <p className="text-2xl font-bold text-gray-900">1,256</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <Eye className="w-8 h-8 text-purple-600" />
            <div>
              <p className="text-sm text-gray-600">ملفات هذا الأسبوع</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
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
                placeholder="البحث في الملفات..."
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

        <MaterialsTable 
          selectedClass={selectedClass}
          searchTerm={searchTerm}
        />
      </div>

      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setShowUploadModal(false)}>
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">رفع ملف جديد</h2>
              <button
                onClick={() => setShowUploadModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  عنوان الملف
                </label>
                <input
                  type="text"
                  placeholder="مثال: مذكرة الفيزياء - الوحدة الثالثة"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الصف المستهدف
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                  <option value="">اختر الصف</option>
                  <option value="grade3">الثالث الثانوي</option>
                  <option value="grade2">الثاني الثانوي</option>
                  <option value="grade1">الأول الثانوي</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الملف
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">اسحب الملف هنا أو اضغط لاختيار</p>
                  <input type="file" className="hidden" accept=".pdf,.doc,.docx,.ppt,.pptx" />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                >
                  رفع الملف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};