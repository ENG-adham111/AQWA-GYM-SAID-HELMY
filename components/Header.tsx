
import React from 'react';
import { useLocation } from 'react-router-dom';

const pageTitles: { [key: string]: string } = {
  '/dashboard': 'لوحة التحكم',
  '/members': 'إدارة الأعضاء',
  '/payments': 'سجل المدفوعات',
  '/reports': 'التقارير والإحصائيات',
  '/settings': 'إعدادات النظام',
};

const Header: React.FC = () => {
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'GYM ERP';

  return (
    <header className="flex items-center justify-between h-20 px-6 bg-gray-800 border-b border-gray-700">
      <h1 className="text-xl font-semibold text-white">{title}</h1>
      <div className="flex items-center">
        <div className="relative">
          <button className="flex items-center focus:outline-none">
            <span className="me-2 text-white">أهلاً, مدير</span>
            <img
              className="w-10 h-10 rounded-full object-cover"
              src="https://picsum.photos/seed/admin/200"
              alt="Admin"
            />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
