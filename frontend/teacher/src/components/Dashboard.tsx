import React from 'react';
import { Users, UserCheck, BookOpen, CreditCard, TrendingUp, Calendar } from 'lucide-react';
import { StatsCard } from './ui/StatsCard';

interface DashboardProps {
  teacherData: any;
}

export const Dashboard: React.FC<DashboardProps> = ({ teacherData }) => {
  const stats = [
    {
      title: 'إجمالي الطلاب',
      value: '156',
      icon: Users,
      color: 'blue' as const,
      trend: '+12% من الشهر الماضي'
    },
    {
      title: 'الحضور اليوم',
      value: '142',
      icon: UserCheck,
      color: 'green' as const,
      trend: '91% معدل الحضور'
    },
    {
      title: 'الامتحانات هذا الأسبوع',
      value: '8',
      icon: BookOpen,
      color: 'purple' as const,
      trend: '3 امتحانات معلقة'
    },
    {
      title: 'المدفوعات المعلقة',
      value: '23',
      icon: CreditCard,
      color: 'orange' as const,
      trend: 'بحاجة للمتابعة'
    }
  ];

  const recentActivities = [
    { type: 'attendance', message: 'تم تسجيل حضور الصف الثالث الثانوي', time: 'منذ 5 دقائق' },
    { type: 'grade', message: 'تم إضافة درجات امتحان الرياضيات للصف الثاني', time: 'منذ 15 دقيقة' },
    { type: 'payment', message: 'تم استلام دفعة من أحمد محمد', time: 'منذ 30 دقيقة' },
    { type: 'material', message: 'تم رفع مذكرة الفيزياء الجديدة', time: 'منذ ساعة' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            مرحباً {teacherData?.name || 'أستاذ أحمد'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">إليك ملخص سريع لليوم</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Calendar className="w-4 h-4" />
          <span>{new Date().toLocaleDateString('ar-EG', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">الأنشطة الأخيرة</h2>
            <TrendingUp className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'attendance' ? 'bg-green-500' :
                  activity.type === 'grade' ? 'bg-blue-500' :
                  activity.type === 'payment' ? 'bg-orange-500' : 'bg-purple-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.message}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">الفصول النشطة</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">الصف الثالث الثانوي</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">32 طالب • الفيزياء</p>
              </div>
              <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded-full">نشط</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">الصف الثاني الثانوي</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">28 طالب • الرياضيات</p>
              </div>
              <span className="text-xs bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full">منتهي</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">الصف الأول الثانوي</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">25 طالب • العلوم</p>
              </div>
              <span className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-1 rounded-full">قريباً</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};