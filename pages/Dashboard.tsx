
import React, { useEffect, useState } from 'react';
import { getDashboardStats, getRevenueData } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: string;
    color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex items-center">
        <div className={`p-4 rounded-full ${color}`}>
            <i className={`fas ${icon} text-2xl text-white`}></i>
        </div>
        <div className="ms-4">
            <p className="text-gray-400">{title}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    </div>
);


const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({ totalMembers: 0, activeMembers: 0, expiredMembers: 0, todaysRevenue: 0, monthlyRevenue: 0 });
  const [revenueData, setRevenueData] = useState<{name: string, revenue: number}[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const statsData = await getDashboardStats();
        const chartData = await getRevenueData();
        setStats(statsData);
        setRevenueData(chartData);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if(loading) {
    return <div className="text-center p-10">...جاري التحميل</div>;
  }

  return (
    <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-6">
            <StatCard title="إجمالي الأعضاء" value={stats.totalMembers} icon="fa-users" color="bg-blue-500" />
            <StatCard title="الأعضاء النشطين" value={stats.activeMembers} icon="fa-user-check" color="bg-green-500" />
            <StatCard title="الاشتراكات المنتهية" value={stats.expiredMembers} icon="fa-user-times" color="bg-red-500" />
            <StatCard title="إيرادات اليوم" value={`${stats.todaysRevenue} ج.م`} icon="fa-wallet" color="bg-yellow-500" />
            <StatCard title="إيرادات الشهر" value={`${stats.monthlyRevenue} ج.م`} icon="fa-money-bill-wave" color="bg-indigo-500" />
        </div>

        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-white">إيرادات آخر 12 شهر</h2>
            <ResponsiveContainer width="100%" height={400}>
                <BarChart data={revenueData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                    <XAxis dataKey="name" stroke="#A0AEC0" />
                    <YAxis stroke="#A0AEC0" />
                    <Tooltip contentStyle={{ backgroundColor: '#2D3748', border: 'none' }} />
                    <Legend />
                    <Bar dataKey="revenue" fill="#4299E1" name="الإيرادات" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    </div>
  );
};

export default Dashboard;
