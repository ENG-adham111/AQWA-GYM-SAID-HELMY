
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar: React.FC = () => {
  const { logout } = useAuth();

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center px-4 py-3 text-gray-200 transition-colors duration-200 transform rounded-md hover:bg-gray-700 ${
      isActive ? 'bg-gray-700' : ''
    }`;

  return (
    <div className="flex flex-col w-64 bg-gray-800">
      <div className="flex items-center justify-center h-20 border-b border-gray-700">
        <h1 className="text-2xl font-bold text-white">GYM ERP</h1>
      </div>
      <div className="flex flex-col flex-1 p-4">
        <nav className="flex-1">
          <NavLink to="/dashboard" className={navLinkClasses}>
            <i className="fas fa-chart-pie me-3"></i>
            لوحة التحكم
          </NavLink>
          <NavLink to="/members" className={navLinkClasses}>
            <i className="fas fa-users me-3"></i>
            الأعضاء
          </NavLink>
          <NavLink to="/payments" className={navLinkClasses}>
            <i className="fas fa-dollar-sign me-3"></i>
            المدفوعات
          </NavLink>
          <NavLink to="/reports" className={navLinkClasses}>
            <i className="fas fa-file-alt me-3"></i>
            التقارير
          </NavLink>
          <NavLink to="/settings" className={navLinkClasses}>
            <i className="fas fa-cog me-3"></i>
            الإعدادات
          </NavLink>
        </nav>
        <div>
          <button onClick={logout} className="flex items-center w-full px-4 py-3 text-red-400 transition-colors duration-200 transform rounded-md hover:bg-red-900/50">
            <i className="fas fa-sign-out-alt me-3"></i>
            تسجيل الخروج
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
