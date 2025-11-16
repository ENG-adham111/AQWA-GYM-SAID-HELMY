
import React, { useState, useEffect, useMemo } from 'react';
import { getMembers, deleteMember } from '../services/api';
import { Member } from '../types';
import MemberForm from '../components/MemberForm';

const getStatusChip = (status: Member['status']) => {
    switch (status) {
        case 'active':
            return <span className="px-2 py-1 text-xs font-bold text-green-100 bg-green-600 rounded-full">نشط</span>;
        case 'expiring_soon':
            return <span className="px-2 py-1 text-xs font-bold text-yellow-100 bg-yellow-500 rounded-full">قارب على الانتهاء</span>;
        case 'expired':
            return <span className="px-2 py-1 text-xs font-bold text-red-100 bg-red-600 rounded-full">منتهي</span>;
        default:
            return null;
    }
};

const getDaysRemaining = (endDate: string) => {
    const end = new Date(endDate);
    const now = new Date();
    const diffTime = end.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
};

const Members: React.FC = () => {
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedMember, setSelectedMember] = useState<Member | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const fetchMembers = async () => {
        setLoading(true);
        try {
            const data = await getMembers();
            setMembers(data);
        } catch (error) {
            console.error("Failed to fetch members:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMembers();
    }, []);

    const handleAddMember = () => {
        setSelectedMember(null);
        setIsModalOpen(true);
    };

    const handleEditMember = (member: Member) => {
        setSelectedMember(member);
        setIsModalOpen(true);
    };

    const handleDeleteMember = async (id: string) => {
        if (window.confirm('هل أنت متأكد من حذف هذا العضو؟')) {
            await deleteMember(id);
            fetchMembers();
        }
    };

    const filteredMembers = useMemo(() => {
        return members
            .filter(member => 
                member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                member.phone.includes(searchTerm)
            )
            .filter(member => 
                statusFilter === 'all' || member.status === statusFilter
            );
    }, [members, searchTerm, statusFilter]);

    if (loading) return <div className="text-center p-10">...جاري التحميل</div>;

    return (
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <input
                        type="text"
                        placeholder="ابحث بالاسم أو رقم الهاتف..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="all">كل الحالات</option>
                        <option value="active">نشط</option>
                        <option value="expiring_soon">قارب على الانتهاء</option>
                        <option value="expired">منتهي</option>
                    </select>
                </div>
                <button onClick={handleAddMember} className="px-4 py-2 font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700">
                    <i className="fas fa-plus me-2"></i> إضافة عضو جديد
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-right text-gray-400">
                    <thead className="text-xs text-gray-300 uppercase bg-gray-700">
                        <tr>
                            <th scope="col" className="px-6 py-3">الصورة</th>
                            <th scope="col" className="px-6 py-3">الاسم</th>
                            <th scope="col" className="px-6 py-3">رقم الهاتف</th>
                            <th scope="col" className="px-6 py-3">الاشتراك</th>
                            <th scope="col" className="px-6 py-3">تاريخ الانتهاء</th>
                            <th scope="col" className="px-6 py-3">الأيام المتبقية</th>
                            <th scope="col" className="px-6 py-3">الحالة</th>
                            <th scope="col" className="px-6 py-3">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMembers.map(member => (
                            <tr key={member.id} className="border-b bg-gray-800 border-gray-700 hover:bg-gray-600">
                                <td className="px-6 py-4">
                                    <img src={member.photo} alt={member.name} className="w-10 h-10 rounded-full object-cover" />
                                </td>
                                <th scope="row" className="px-6 py-4 font-medium text-white whitespace-nowrap">
                                    {member.name}
                                </th>
                                <td className="px-6 py-4">{member.phone}</td>
                                <td className="px-6 py-4">{member.subscriptionType}</td>
                                <td className="px-6 py-4">{new Date(member.endDate).toLocaleDateString('ar-EG')}</td>
                                <td className="px-6 py-4">{getDaysRemaining(member.endDate)}</td>
                                <td className="px-6 py-4">{getStatusChip(member.status)}</td>
                                <td className="px-6 py-4 flex items-center gap-3">
                                    <button onClick={() => handleEditMember(member)} className="text-blue-400 hover:text-blue-300"><i className="fas fa-edit"></i></button>
                                    <button onClick={() => handleDeleteMember(member.id)} className="text-red-400 hover:text-red-300"><i className="fas fa-trash"></i></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <MemberForm
                    member={selectedMember}
                    onClose={() => setIsModalOpen(false)}
                    onSave={() => {
                        fetchMembers();
                        setIsModalOpen(false);
                    }}
                />
            )}
        </div>
    );
};

export default Members;
