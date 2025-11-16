
import { Member, Payment } from '../types';

let members: Member[] = [
    { id: '1', name: 'أحمد محمود', phone: '01012345678', age: 28, subscriptionType: '3 أشهر', startDate: '2024-05-01', endDate: '2024-08-01', price: 500, status: 'active', photo: 'https://picsum.photos/seed/ahmed/200' },
    { id: '2', name: 'فاطمة الزهراء', phone: '01123456789', age: 24, subscriptionType: '1 شهر', startDate: '2024-06-15', endDate: '2024-07-15', price: 200, status: 'expiring_soon', photo: 'https://picsum.photos/seed/fatima/200' },
    { id: '3', name: 'محمد علي', phone: '01234567890', age: 35, subscriptionType: '6 أشهر', startDate: '2024-01-10', endDate: '2024-07-10', price: 900, status: 'expiring_soon', photo: 'https://picsum.photos/seed/mohamed/200' },
    { id: '4', name: 'سارة إبراهيم', phone: '01545678901', age: 29, subscriptionType: '12 شهر', startDate: '2023-08-01', endDate: '2024-08-01', price: 1500, status: 'active', photo: 'https://picsum.photos/seed/sara/200' },
    { id: '5', name: 'خالد وليد', phone: '01098765432', age: 22, subscriptionType: '1 شهر', startDate: '2024-05-20', endDate: '2024-06-20', price: 200, status: 'expired', photo: 'https://picsum.photos/seed/khaled/200' },
];

let payments: Payment[] = [
    { id: 'p1', memberId: '1', memberName: 'أحمد محمود', amount: 500, date: '2024-05-01', subscriptionType: '3 أشهر' },
    { id: 'p2', memberId: '2', memberName: 'فاطمة الزهراء', amount: 200, date: '2024-06-15', subscriptionType: '1 شهر' },
    { id: 'p3', memberId: '3', memberName: 'محمد علي', amount: 900, date: '2024-01-10', subscriptionType: '6 أشهر' },
    { id: 'p4', memberId: '4', memberName: 'سارة إبراهيم', amount: 1500, date: '2023-08-01', subscriptionType: '12 شهر' },
    { id: 'p5', memberId: '5', memberName: 'خالد وليد', amount: 200, date: '2024-05-20', subscriptionType: '1 شهر' },
    { id: 'p6', memberId: '1', memberName: 'أحمد محمود', amount: 500, date: '2024-02-01', subscriptionType: '3 أشهر' },
];

const simulateDelay = <T,>(data: T): Promise<T> => 
  new Promise(resolve => setTimeout(() => resolve(data), 500));

const getDaysRemaining = (endDate: string) => {
    const end = new Date(endDate);
    const now = new Date();
    const diffTime = end.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

const getStatus = (endDate: string): 'active' | 'expired' | 'expiring_soon' => {
    const daysRemaining = getDaysRemaining(endDate);
    if (daysRemaining < 0) return 'expired';
    if (daysRemaining <= 7) return 'expiring_soon';
    return 'active';
};

// Members API
export const getMembers = async (): Promise<Member[]> => {
    const updatedMembers = members.map(m => ({...m, status: getStatus(m.endDate)}));
    return simulateDelay(updatedMembers);
};

export const getMember = async (id: string): Promise<Member | undefined> => {
    const member = members.find(m => m.id === id);
    if(member) {
        return simulateDelay({...member, status: getStatus(member.endDate)});
    }
    return simulateDelay(undefined);
};

export const addMember = async (memberData: Omit<Member, 'id' | 'status'>): Promise<Member> => {
    const newMember: Member = {
        ...memberData,
        id: (members.length + 1).toString(),
        status: getStatus(memberData.endDate),
    };
    members.push(newMember);
    return simulateDelay(newMember);
};

export const updateMember = async (id: string, memberData: Partial<Member>): Promise<Member | undefined> => {
    const index = members.findIndex(m => m.id === id);
    if (index > -1) {
        members[index] = { ...members[index], ...memberData };
        return simulateDelay(members[index]);
    }
    return simulateDelay(undefined);
};

export const deleteMember = async (id: string): Promise<boolean> => {
    const initialLength = members.length;
    members = members.filter(m => m.id !== id);
    return simulateDelay(members.length < initialLength);
};

export const renewSubscription = async (id: string, newEndDate: string, price: number, subscriptionType: Member['subscriptionType']): Promise<Member | undefined> => {
    const index = members.findIndex(m => m.id === id);
    if (index > -1) {
        members[index].endDate = newEndDate;
        members[index].startDate = new Date().toISOString().split('T')[0];
        members[index].price = price;
        members[index].subscriptionType = subscriptionType;

        const newPayment: Payment = {
            id: `p${payments.length + 1}`,
            memberId: id,
            memberName: members[index].name,
            amount: price,
            date: new Date().toISOString().split('T')[0],
            subscriptionType: subscriptionType,
        };
        payments.push(newPayment);
        return simulateDelay(members[index]);
    }
    return simulateDelay(undefined);
}

// Payments API
export const getPayments = async (): Promise<Payment[]> => {
    return simulateDelay(payments);
};

export const addPayment = async (paymentData: Omit<Payment, 'id'>): Promise<Payment> => {
    const newPayment: Payment = {
        ...paymentData,
        id: `p${payments.length + 1}`,
    };
    payments.push(newPayment);
    return simulateDelay(newPayment);
};

// Stats API
export const getDashboardStats = async () => {
    const activeMembers = members.filter(m => getStatus(m.endDate) !== 'expired').length;
    const expiredMembers = members.length - activeMembers;
    const today = new Date().toISOString().split('T')[0];
    const todaysRevenue = payments.filter(p => p.date === today).reduce((sum, p) => sum + p.amount, 0);
    const thisMonth = new Date().toISOString().slice(0, 7);
    const monthlyRevenue = payments.filter(p => p.date.startsWith(thisMonth)).reduce((sum, p) => sum + p.amount, 0);
    
    return simulateDelay({
        totalMembers: members.length,
        activeMembers,
        expiredMembers,
        todaysRevenue,
        monthlyRevenue,
    });
};

export const getRevenueData = async () => {
    const data: { name: string; revenue: number }[] = [];
    const months = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    
    for (let i = 11; i >= 0; i--) {
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        const month = d.getMonth();
        const year = d.getFullYear();
        const monthKey = `${year}-${(month + 1).toString().padStart(2, '0')}`;
        
        const monthRevenue = payments
            .filter(p => p.date.startsWith(monthKey))
            .reduce((sum, p) => sum + p.amount, 0);
            
        data.push({ name: months[month], revenue: monthRevenue });
    }
    return simulateDelay(data);
};
