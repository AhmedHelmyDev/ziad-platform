import React, { useState } from 'react';
import { MessageCircle, CreditCard, AlertTriangle, CheckCircle, Phone } from 'lucide-react';

interface PaymentsTableProps {
  selectedClass: string;
  selectedStatus: string;
  searchTerm: string;
}

interface StudentPayment {
  id: string;
  name: string;
  class: string;
  code: string;
  monthlyFee: number;
  paidAmount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  lastPayment: string;
  phone: string;
}

export const PaymentsTable: React.FC<PaymentsTableProps> = ({
  selectedClass,
  selectedStatus,
  searchTerm
}) => {
  const [payments, setPayments] = useState<StudentPayment[]>([
    {
      id: '1',
      name: 'أحمد محمد علي',
      class: 'grade3',
      code: 'ST001',
      monthlyFee: 400,
      paidAmount: 400,
      dueDate: '2024-12-15',
      status: 'paid',
      lastPayment: '2024-12-01',
      phone: '01234567890'
    },
    {
      id: '2',
      name: 'فاطمة أحمد حسن',
      class: 'grade3',
      code: 'ST002',
      monthlyFee: 400,
      paidAmount: 400,
      dueDate: '2024-12-15',
      status: 'paid',
      lastPayment: '2024-12-02',
      phone: '01234567891'
    },
    {
      id: '3',
      name: 'محمد عبدالله',
      class: 'grade2',
      code: 'ST003',
      monthlyFee: 350,
      paidAmount: 0,
      dueDate: '2024-12-10',
      status: 'overdue',
      lastPayment: '2024-11-01',
      phone: '01234567892'
    },
    {
      id: '4',
      name: 'نور محمود',
      class: 'grade2',
      code: 'ST004',
      monthlyFee: 350,
      paidAmount: 200,
      dueDate: '2024-12-20',
      status: 'pending',
      lastPayment: '2024-11-15',
      phone: '01234567893'
    },
    {
      id: '5',
      name: 'يوسف خالد',
      class: 'grade1',
      code: 'ST005',
      monthlyFee: 300,
      paidAmount: 300,
      dueDate: '2024-12-25',
      status: 'paid',
      lastPayment: '2024-12-05',
      phone: '01234567894'
    },
    {
      id: '6',
      name: 'مريم سعد',
      class: 'grade1',
      code: 'ST006',
      monthlyFee: 300,
      paidAmount: 150,
      dueDate: '2024-12-18',
      status: 'pending',
      lastPayment: '2024-11-20',
      phone: '01234567895'
    },
  ]);

  const filteredPayments = payments.filter(payment => {
    const matchesClass = selectedClass === 'all' || payment.class === selectedClass;
    const matchesStatus = selectedStatus === 'all' || payment.status === selectedStatus;
    const matchesSearch = payment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.phone.includes(searchTerm);
    return matchesClass && matchesStatus && matchesSearch;
  });

  const getClassLabel = (classCode: string) => {
    switch (classCode) {
      case 'grade3': return 'الثالث الثانوي';
      case 'grade2': return 'الثاني الثانوي';
      case 'grade1': return 'الأول الثانوي';
      default: return classCode;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return (
          <span className="flex items-center gap-1 bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
            <CheckCircle className="w-3 h-3" />
            مدفوع
          </span>
        );
      case 'pending':
        return (
          <span className="flex items-center gap-1 bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full">
            <CreditCard className="w-3 h-3" />
            معلق
          </span>
        );
      case 'overdue':
        return (
          <span className="flex items-center gap-1 bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full">
            <AlertTriangle className="w-3 h-3" />
            متأخر
          </span>
        );
      default:
        return null;
    }
  };

  const markAsPaid = (studentId: string) => {
    setPayments(prev => prev.map(payment =>
      payment.id === studentId 
        ? { 
            ...payment, 
            status: 'paid' as const, 
            paidAmount: payment.monthlyFee,
            lastPayment: new Date().toISOString().split('T')[0]
          } 
        : payment
    ));
  };

  const sendWhatsAppReminder = (phone: string, name: string) => {
    // في التطبيق الحقيقي، هذا سيكون API call
    console.log(`إرسال تذكير واتساب إلى ${name} على ${phone}`);
    alert(`تم إرسال تذكير دفع إلى ${name}`);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-right py-3 px-4 font-semibold text-gray-700">الطالب</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700">الكود</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700">الصف</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">الرسوم الشهرية</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">المدفوع</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">الحالة</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">آخر دفعة</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {filteredPayments.map((payment) => (
            <tr key={payment.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150">
              <td className="py-4 px-4">
                <div>
                  <div className="font-medium text-gray-900">{payment.name}</div>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                    <Phone className="w-3 h-3" />
                    {payment.phone}
                  </div>
                </div>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm font-mono text-gray-600 bg-gray-100 px-2 py-1 rounded">
                  {payment.code}
                </span>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm text-gray-600">{getClassLabel(payment.class)}</span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className="text-sm font-semibold text-gray-900">{payment.monthlyFee} ج.م</span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className={`text-sm font-semibold ${
                  payment.paidAmount >= payment.monthlyFee 
                    ? 'text-green-700' 
                    : payment.paidAmount > 0 
                      ? 'text-orange-700' 
                      : 'text-red-700'
                }`}>
                  {payment.paidAmount} ج.م
                </span>
              </td>
              <td className="py-4 px-4 text-center">
                {getStatusBadge(payment.status)}
              </td>
              <td className="py-4 px-4 text-center">
                <span className="text-sm text-gray-600">
                  {new Date(payment.lastPayment).toLocaleDateString('ar-EG')}
                </span>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center justify-center gap-2">
                  {payment.status !== 'paid' && (
                    <button
                      onClick={() => markAsPaid(payment.id)}
                      className="p-2 hover:bg-green-50 text-gray-400 hover:text-green-600 rounded-lg transition-colors duration-200"
                      title="تسجيل كمدفوع"
                    >
                      <CheckCircle className="w-4 h-4" />
                    </button>
                  )}
                  
                  <button
                    onClick={() => sendWhatsAppReminder(payment.phone, payment.name)}
                    className="p-2 hover:bg-green-50 text-gray-400 hover:text-green-600 rounded-lg transition-colors duration-200"
                    title="إرسال تذكير واتساب"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>

                  <button
                    className="p-2 hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-lg transition-colors duration-200"
                    title="تفاصيل الدفع"
                  >
                    <CreditCard className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {filteredPayments.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          لا توجد نتائج للبحث الحالي
        </div>
      )}
    </div>
  );
};