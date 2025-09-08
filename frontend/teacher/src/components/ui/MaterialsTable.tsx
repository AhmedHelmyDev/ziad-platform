import React, { useState } from 'react';
import { FileText, Download, Eye, Users, Calendar, Trash2 } from 'lucide-react';

interface MaterialsTableProps {
  selectedClass: string;
  searchTerm: string;
}

interface Material {
  id: string;
  title: string;
  class: string;
  type: string;
  size: string;
  uploadDate: string;
  downloads: number;
  views: number;
}

export const MaterialsTable: React.FC<MaterialsTableProps> = ({
  selectedClass,
  searchTerm
}) => {
  const [materials, setMaterials] = useState<Material[]>([
    {
      id: '1',
      title: 'مذكرة الفيزياء - الحركة في بعد واحد',
      class: 'grade3',
      type: 'PDF',
      size: '2.3 MB',
      uploadDate: '2024-12-10',
      downloads: 45,
      views: 78
    },
    {
      id: '2',
      title: 'تمارين الرياضيات - التفاضل والتكامل',
      class: 'grade3',
      type: 'PDF',
      size: '1.8 MB',
      uploadDate: '2024-12-08',
      downloads: 38,
      views: 52
    },
    {
      id: '3',
      title: 'شرح الكيمياء - الجدول الدوري',
      class: 'grade2',
      type: 'PowerPoint',
      size: '5.2 MB',
      uploadDate: '2024-12-05',
      downloads: 29,
      views: 41
    },
    {
      id: '4',
      title: 'أوراق عمل العلوم - النباتات',
      class: 'grade1',
      type: 'Word',
      size: '0.9 MB',
      uploadDate: '2024-12-03',
      downloads: 22,
      views: 35
    },
  ]);

  const filteredMaterials = materials.filter(material => {
    const matchesClass = selectedClass === 'all' || material.class === selectedClass;
    const matchesSearch = material.title.toLowerCase().includes(searchTerm.toLowerCase());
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

  const getFileIcon = (type: string) => {
    return <FileText className="w-5 h-5 text-blue-600" />;
  };

  const deleteMaterial = (materialId: string) => {
    setMaterials(prev => prev.filter(material => material.id !== materialId));
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-right py-3 px-4 font-semibold text-gray-700">الملف</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700">الصف</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">الحجم</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">تاريخ الرفع</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">الإحصائيات</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {filteredMaterials.map((material) => (
            <tr key={material.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150">
              <td className="py-4 px-4">
                <div className="flex items-center gap-3">
                  {getFileIcon(material.type)}
                  <div>
                    <div className="font-medium text-gray-900">{material.title}</div>
                    <div className="text-sm text-gray-500">{material.type}</div>
                  </div>
                </div>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm text-gray-600">{getClassLabel(material.class)}</span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className="text-sm text-gray-600">{material.size}</span>
              </td>
              <td className="py-4 px-4 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    {new Date(material.uploadDate).toLocaleDateString('ar-EG')}
                  </span>
                </div>
              </td>
              <td className="py-4 px-4 text-center">
                <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Download className="w-3 h-3" />
                    <span>{material.downloads}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    <span>{material.views}</span>
                  </div>
                </div>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center justify-center gap-2">
                  <button
                    className="p-2 hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-lg transition-colors duration-200"
                    title="معاينة"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  
                  <button
                    className="p-2 hover:bg-green-50 text-gray-400 hover:text-green-600 rounded-lg transition-colors duration-200"
                    title="تحميل"
                  >
                    <Download className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => deleteMaterial(material.id)}
                    className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-600 rounded-lg transition-colors duration-200"
                    title="حذف"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {filteredMaterials.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          لا توجد ملفات للعرض
        </div>
      )}
    </div>
  );
};