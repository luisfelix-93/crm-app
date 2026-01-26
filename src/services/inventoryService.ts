import { Product, StockAdjustmentRequest } from "../types";
import { authService } from "./authService";

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const ENABLE_MOCK = import.meta.env.VITE_ENABLE_MOCK === 'true';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const inventoryService = {
    async getProducts(): Promise<Product[]> {
        if (ENABLE_MOCK) {
            await delay(500);
            return [
                {
                    id: "1",
                    name: "Pão de Hambúrguer",
                    currentStock: 100,
                    costPrice: 1.50,
                    unit: "un"
                },
                {
                    id: "2",
                    name: "Carne Moída",
                    currentStock: 50,
                    costPrice: 15.00,
                    unit: "kg"
                }
            ];
        }

        const { token } = authService.getStoredAuth();
        const response = await fetch(`${API_BASE_URL}/api/inventory/products`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) throw new Error('Falha ao buscar produtos');
        return response.json();
    },

    async adjustStock(data: StockAdjustmentRequest): Promise<void> {
        if (ENABLE_MOCK) {
            await delay(500);
            console.log('Mock stock adjustment:', data);
            return;
        }

        const { token } = authService.getStoredAuth();
        const response = await fetch(`${API_BASE_URL}/api/inventory/stock-adjustment`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) throw new Error('Falha ao ajustar estoque');
    }
};
