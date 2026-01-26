import { FinancialTransaction, DashboardReport, BillingByChannel } from "../types";
import { authService } from "./authService";

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const ENABLE_MOCK = import.meta.env.VITE_ENABLE_MOCK === 'true';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const financeService = {
    async getTransactions(startDate: string, endDate: string): Promise<FinancialTransaction[]> {
        if (ENABLE_MOCK) {
            await delay(500);
            return [
                {
                    id: "1",
                    date: "2024-01-15",
                    description: "Venda iFood",
                    amount: 50.00,
                    type: "income",
                    channel: "iFood"
                },
                {
                    id: "2",
                    date: "2024-01-16",
                    description: "Compra Fornecedor",
                    amount: 200.00,
                    type: "expense"
                }
            ];
        }

        const { token } = authService.getStoredAuth();
        const query = new URLSearchParams({ startDate, endDate }).toString();
        const response = await fetch(`${API_BASE_URL}/api/finances/transactions?${query}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) throw new Error('Falha ao buscar transações');
        return response.json();
    },

    async getDashboardReport(): Promise<DashboardReport> {
        if (ENABLE_MOCK) {
            await delay(500);
            return {
                totalIncome: 1500.00,
                totalExpense: 500.00,
                balance: 1000.00
            };
        }

        const { token } = authService.getStoredAuth();
        const response = await fetch(`${API_BASE_URL}/api/finances/reports/dashboard`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) throw new Error('Falha ao buscar relatório');
        return response.json();
    },

    async getBillingByChannel(): Promise<BillingByChannel[]> {
        if (ENABLE_MOCK) {
            await delay(500);
            return [
                {
                    channel: "iFood",
                    totalAmount: 1200.00,
                    transactionCount: 15
                },
                {
                    channel: "Balcão",
                    totalAmount: 300.00,
                    transactionCount: 5
                }
            ];
        }

        const { token } = authService.getStoredAuth();
        const response = await fetch(`${API_BASE_URL}/api/finances/reports/billing-by-channel`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) throw new Error('Falha ao buscar faturamento por canal');
        return response.json();
    }
};
