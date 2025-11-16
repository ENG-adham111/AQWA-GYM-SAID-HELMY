
export interface Member {
  id: string;
  name: string;
  phone: string;
  age: number;
  subscriptionType: '1 شهر' | '3 أشهر' | '6 أشهر' | '12 شهر';
  startDate: string;
  endDate: string;
  price: number;
  notes?: string;
  photo?: string;
  status: 'active' | 'expired' | 'expiring_soon';
}

export interface Payment {
  id: string;
  memberId: string;
  memberName: string;
  amount: number;
  date: string;
  subscriptionType: '1 شهر' | '3 أشهر' | '6 أشهر' | '12 شهر';
}

export interface Renewal {
    date: string;
    endDate: string;
    amount: number;
}
