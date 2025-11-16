
import React, { useState } from 'react';
import { Member } from '../types';
import { addMember, updateMember, renewSubscription } from '../services/api';

interface MemberFormProps {
    member: Member | null;
    onClose: () => void;
    onSave: () => void;
}

const subscriptionOptions = [
    { type: '1 شهر', duration: 1, price: 200 },
    { type: '3 أشهر', duration: 3, price: 500 },
    { type: '6 أشهر', duration: 6, price: 900 },
    { type: '12 شهر', duration: 12, price: 1500 },
] as const;

type SubscriptionType = typeof subscriptionOptions[number]['type'];


const MemberForm: React.FC<MemberFormProps> = ({ member, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        name: member?.name || '',
        phone: member?.phone || '',
        age: member?.age || 25,
        subscriptionType: member?.subscriptionType || '1 شهر',
        startDate: member?.startDate || new Date().toISOString().split('T')[0],
        endDate: member?.endDate || '',
        price: member?.price || 200,
        notes: member?.notes || '',
        photo: member?.photo || 'https://picsum.photos/seed/new/200',
    });
    const [isRenewing, setIsRenewing] = useState(false);

    const handleSubscriptionChange = (subType: SubscriptionType) => {
        const selectedSub = subscriptionOptions.find(s => s.type === subType);
        if (selectedSub) {
            const startDate = new Date();
            const endDate = new Date(startDate);
            endDate.setMonth(startDate.getMonth() + selectedSub.duration);

            setFormData(prev => ({
                ...prev,
                subscriptionType: selectedSub.type,
                price: selectedSub.price,
                startDate: startDate.toISOString().split('T')[0],
                endDate: endDate.toISOString().split('T')[0],
            }));
        }
    };

    const handleRenew = async (subType: SubscriptionType) => {
        if (!member) return;
        const selectedSub = subscriptionOptions.find(s => s.type === subType);
        if (selectedSub) {
            const currentEndDate = new Date(member.endDate);
            const startDate = new Date() > currentEndDate ? new Date() : currentEndDate;
            const newEndDate = new Date(startDate);
            newEndDate.setMonth(startDate.getMonth() + selectedSub.duration);
            
            await renewSubscription(member.id, newEndDate.toISOString().split('T')[0], selectedSub.price, selectedSub.type);
            onSave();
        }
    }


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (member) {
            await updateMember(member.id, formData);
        } else {
            const dataToSend = { ...formData, age: Number(formData.age), price: Number(formData.price) };
            await addMember(dataToSend);
        }
        onSave();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
            <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-2xl text-white">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">{member ? (isRenewing ? 'تجديد اشتراك' : 'تعديل عضو') : 'إضافة عضو جديد'}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white">&times;</button>
                </div>
                
                {member && !isRenewing && (
                    <div className="mb-4">
                        <button onClick={() => setIsRenewing(true)} className="w-full px-4 py-2 font-bold text-white bg-green-600 rounded-md hover:bg-green-700">
                            تجديد الاشتراك
                        </button>
                    </div>
                )}
                
                {isRenewing ? (
                    <div className="grid grid-cols-2 gap-4">
                        {subscriptionOptions.map(sub => (
                             <button key={sub.type} onClick={() => handleRenew(sub.type)} className="p-4 bg-gray-700 rounded-lg hover:bg-blue-600 transition-colors">
                                <p className="font-bold text-lg">{sub.type}</p>
                                <p className="text-gray-300">{sub.price} ج.م</p>
                            </button>
                        ))}
                    </div>
                ) : (
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block mb-1 text-sm">الاسم</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 bg-gray-700 rounded"/>
                        </div>
                        <div>
                            <label className="block mb-1 text-sm">رقم الهاتف</label>
                            <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full p-2 bg-gray-700 rounded"/>
                        </div>
                        <div>
                            <label className="block mb-1 text-sm">العمر</label>
                            <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full p-2 bg-gray-700 rounded"/>
                        </div>
                        <div>
                            <label className="block mb-1 text-sm">نوع الاشتراك</label>
                            <select name="subscriptionType" value={formData.subscriptionType} onChange={(e) => handleSubscriptionChange(e.target.value as SubscriptionType)} className="w-full p-2 bg-gray-700 rounded">
                                {subscriptionOptions.map(sub => <option key={sub.type} value={sub.type}>{sub.type}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block mb-1 text-sm">تاريخ البدء</label>
                            <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} className="w-full p-2 bg-gray-700 rounded" disabled/>
                        </div>
                        <div>
                            <label className="block mb-1 text-sm">تاريخ الانتهاء</label>
                            <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} className="w-full p-2 bg-gray-700 rounded" disabled/>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block mb-1 text-sm">السعر</label>
                            <input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full p-2 bg-gray-700 rounded" disabled/>
                        </div>
                         <div className="md:col-span-2">
                            <label className="block mb-1 text-sm">ملاحظات</label>
                            <textarea name="notes" value={formData.notes} onChange={handleChange} className="w-full p-2 bg-gray-700 rounded h-24"></textarea>
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end gap-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-500">إلغاء</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700">حفظ</button>
                    </div>
                </form>
                )}
            </div>
        </div>
    );
};

export default MemberForm;
