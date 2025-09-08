import React, { useState } from 'react';
import { Search, CreditCard, DollarSign, AlertCircle, CheckCircle } from 'lucide-react';
import { FilterSelect } from './ui/FilterSelect';
import { PaymentsTable } from './ui/PaymentsTable';

export const Payments: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const classes = [
    { value: 'all', label: 'جميع الفصول' },
    { value: 'grade3', label: 'الصف الثالث الثانوي' },
    { value: 'grade2', label: 'الصف الثاني الثانوي' },
    { value: 'grade1', label: 'الصف الأول الثانوي' },
  ];

  const statuses = [
    { value: 'all', label: 'جميع الحالات' },
    { value: 'paid', label: 'مدفوع' },
    { value: 'pending', label: 'معلق' },
    { value: 'overdue', label: 'متأخر' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">المدفوعات والاشتراكات</h1>
          <p className="text-gray-600 mt-1">متابعة حالة دفع الطلاب</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <DollarSign className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-sm text-gray-600">إجمالي المحصل</p>
              <p className="text-2xl font-bold text-gray-900">45,600 ج.م</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-sm text-gray-600">مدفوع</p>
              <p className="text-2xl font-bold text-gray-900">128</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-8 h-8 text-orange-600" />
            <div>
              <p className="text-sm text-gray-600">معلق</p>
              <p className="text-2xl font-bold text-gray-900">18</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <CreditCard className="w-8 h-8 text-red-600" />
            <div>
              <p className="text-sm text-gray-600">متأخر</p>
              <p className="text-2xl font-bold text-gray-900">10</p>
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
            icon={CreditCard}
          />
          
          <FilterSelect
            options={statuses}
            value={selectedStatus}
            onChange={setSelectedStatus}
            placeholder="حالة الدفع"
            icon={DollarSign}
          />
        </div>

        <PaymentsTable 
          selectedClass={selectedClass}
          selectedStatus={selectedStatus}
          searchTerm={searchTerm}
        />
      </div>
    </div>
  );
};