export interface ProductSize {
    size: string;
    quantity: number;
}

export interface Product {
    id: string;
    name: string;
    code: string;
    color: string;
    cost: number;
    sellingPrice: number;
    sizes: ProductSize[];
    totalQuantity: number;
}
export interface CreateDamage {
    productId: string;
    size: string | null;
    quantity: number;
    reason?: string;
    remarks?: string;
    adjustmentType: string;
}

export interface BusinessPerformance {
    totalTurnover: number;
    netProfit: number;
    totalExpenses: number;
    totalExhibitions: number;
    onlineOrders: number;
    onlineSales: number;
    exhibitionSales: number;
    monthlyPerformance: MonthlyPerformance[];
}

export interface MonthlyPerformance {
    month: string;
    turnover: number;
    expenses: number;
    profit: number;
}

export interface InvestmentSummary {
    totalInvestment: number;
    totalWithdrawals: number;
    netInvestment: number;
}