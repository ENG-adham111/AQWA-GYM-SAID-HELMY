
import React, { useState, useRef } from 'react';

const Settings: React.FC = () => {
    const [gymName, setGymName] = useState('My Awesome Gym');
    const [logo, setLogo] = useState<string | null>('https://picsum.photos/seed/logo/100');
    const fileInputRef = useRef<HTMLInputElement>(null);
    
    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setLogo(event.target?.result as string);
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };
    
    const handleExport = () => {
        alert("سيتم تصدير البيانات كملف JSON. (هذه وظيفة وهمية)");
    };

    const handleImport = () => {
        alert("سيتم استيراد البيانات من ملف JSON. (هذه وظيفة وهمية)");
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold text-white">الإعدادات</h1>
            
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <h2 className="text-xl font-bold mb-4 text-white border-b border-gray-700 pb-2">معلومات الجيم</h2>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="gymName" className="block mb-2 text-sm font-medium text-gray-300">اسم الجيم</label>
                        <input
                            type="text"
                            id="gymName"
                            value={gymName}
                            onChange={(e) => setGymName(e.target.value)}
                            className="w-full px-4 py-2 text-gray-100 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-300">شعار الجيم</label>
                        <div className="flex items-center gap-4">
                            {logo && <img src={logo} alt="Logo" className="w-20 h-20 rounded-full object-cover"/>}
                            <button 
                                onClick={() => fileInputRef.current?.click()}
                                className="px-4 py-2 font-semibold text-white bg-gray-600 rounded-md hover:bg-gray-500"
                            >
                                تغيير الشعار
                            </button>
                            <input type="file" ref={fileInputRef} onChange={handleLogoChange} className="hidden" accept="image/*" />
                        </div>
                    </div>
                </div>
                <div className="mt-6">
                    <button className="px-6 py-2 font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700">حفظ التغييرات</button>
                </div>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <h2 className="text-xl font-bold mb-4 text-white border-b border-gray-700 pb-2">إدارة البيانات</h2>
                <div className="flex items-center gap-4">
                    <button onClick={handleExport} className="px-4 py-2 font-semibold text-white bg-green-600 rounded-md hover:bg-green-700">
                        <i className="fas fa-download me-2"></i> تصدير البيانات
                    </button>
                     <button onClick={handleImport} className="px-4 py-2 font-semibold text-white bg-yellow-500 rounded-md hover:bg-yellow-600">
                        <i className="fas fa-upload me-2"></i> استيراد البيانات
                    </button>
                </div>
                <p className="mt-4 text-sm text-gray-400">تصدير جميع بيانات النظام (الأعضاء، المدفوعات، إلخ) كملف JSON للنسخ الاحتياطي، أو استيرادها لاستعادة البيانات.</p>
            </div>
        </div>
    );
};

export default Settings;
