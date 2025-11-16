
import React, { useState, useEffect, useMemo } from 'react';
import { getPayments } from '../services/api';
import { Payment } from '../types';

const Payments: React.FC = () => {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchPayments = async () => {
        setLoading(true);
        try {
            const data = await getPayments();
            setPayments(data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
        } catch (error) {
            console.error("Failed to fetch payments:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPayments();
    }, []);

    const filteredPayments = useMemo(() => {
        return payments.filter(payment =>
            payment.memberName.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [payments, searchTerm]);

    if (loading) return <div className="text-center p-10">...جاري التحميل</div>;

    return (
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-6">
                <input
                    type="text"
                    placeholder="ابحث باسم العضو..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-right text-gray-400">
                    <thead className="text-xs text-gray-300 uppercase bg-gray-700">
                        <tr>
                            <th scope="col" className="px-6 py-3">اسم العضو</th>
                            <th scope="col" className="px-6 py-3">المبلغ</th>
                            <th scope="col" className="px-6 py-3">نوع الاشتراك</th>
                            <th scope="col" className="px-6 py-3">تاريخ الدفع</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPayments.map(payment => (
                            <tr key={payment.id} className="border-b bg-gray-800 border-gray-700 hover:bg-gray-600">
                                <th scope="row" className="px-6 py-4 font-medium text-white whitespace-nowrap">
                                    {payment.memberName}
                                </th>
                                <td className="px-6 py-4">{payment.amount} ج.م</td>
                                <td className="px-6 py-4">{payment.subscriptionType}</td>
                                <td className="px-6 py-4">{new Date(payment.date).toLocaleDateString('ar-EG')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Payments;
