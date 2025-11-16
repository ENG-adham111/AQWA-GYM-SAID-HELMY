
import React from 'react';

const Reports: React.FC = () => {
  const handleExport = (format: 'PDF' | 'CSV') => {
    alert(`سيتم تصدير التقرير كـ ${format}. (هذه وظيفة وهمية)`);
  };

  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold text-white">التقارير</h1>
        
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-white">تقارير الإيرادات</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-700 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">التقرير اليومي</h3>
                    <p className="text-gray-400 mb-4">تقرير مفصل بإيرادات اليوم.</p>
                    <button onClick={() => handleExport('PDF')} className="w-full px-4 py-2 font-bold text-white bg-red-600 rounded-md hover:bg-red-700">تصدير PDF</button>
                </div>
                 <div className="bg-gray-700 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">التقرير الشهري</h3>
                    <p className="text-gray-400 mb-4">تقرير مفصل بإيرادات الشهر الحالي.</p>
                    <button onClick={() => handleExport('PDF')} className="w-full px-4 py-2 font-bold text-white bg-red-600 rounded-md hover:bg-red-700">تصدير PDF</button>
                </div>
                 <div className="bg-gray-700 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">التقرير السنوي</h3>
                    <p className="text-gray-400 mb-4">تقرير مفصل بإيرادات السنة الحالية.</p>
                    <button onClick={() => handleExport('PDF')} className="w-full px-4 py-2 font-bold text-white bg-red-600 rounded-md hover:bg-red-700">تصدير PDF</button>
                </div>
            </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-white">تقارير الأعضاء</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-700 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">قائمة الأعضاء الكاملة</h3>
                    <p className="text-gray-400 mb-4">تصدير قائمة بجميع الأعضاء وبياناتهم.</p>
                    <button onClick={() => handleExport('CSV')} className="w-full px-4 py-2 font-bold text-white bg-green-600 rounded-md hover:bg-green-700">تصدير CSV</button>
                </div>
                <div className="bg-gray-700 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">الاشتراكات التي ستنتهي قريباً</h3>
                    <p className="text-gray-400 mb-4">تصدير قائمة بالأعضاء الذين ستنتهي اشتراكاتهم خلال 7 أيام.</p>
                    <button onClick={() => handleExport('CSV')} className="w-full px-4 py-2 font-bold text-white bg-green-600 rounded-md hover:bg-green-700">تصدير CSV</button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Reports;
