import { Order } from "../types";
import { authService } from "./authService";

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const ENABLE_MOCK = import.meta.env.VITE_ENABLE_MOCK === 'true';

// Mock delay to simulate network
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const orderService = {
    async getOrders(): Promise<Order[]> {
        if (ENABLE_MOCK) {
            console.log('Mocking getOrders');
            await delay(1000);

            return [
                {
                    id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
                    customerName: "João Souza",
                    platform: "iFood",
                    items: [
                        { name: "Hambúrguer", quantity: 2, price: 25.50 }
                    ],
                    status: 1, // Preparing
                    date: new Date().toISOString()
                },
                {
                    id: "4fa85f64-5717-4562-b3fc-2c963f66afa7",
                    customerName: "Ana Lima",
                    platform: "Uber Eats",
                    items: [
                        { name: "Pizza", quantity: 1, price: 45.00 }
                    ],
                    status: 3, // Delivery
                    date: new Date().toISOString()
                }
            ];
        }

        const { token } = authService.getStoredAuth();

        const response = await fetch(`${API_BASE_URL}/api/orders`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Erro ao buscar pedidos' }));
            throw new Error(error.message || 'Erro ao buscar pedidos');
        }

        return response.json();
    },

    async createOrder(order: Order): Promise<Order> {
        if (ENABLE_MOCK) {
            console.log('Mocking createOrder', order);
            await delay(1000);
            return {
                ...order,
                id: 'mock-order-id-' + Math.random().toString(36).substring(7),
                status: 0,
                date: new Date().toISOString()
            };
        }

        const { token } = authService.getStoredAuth();

        const response = await fetch(`${API_BASE_URL}/api/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(order),
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Erro ao criar pedido' }));
            throw new Error(error.message || 'Erro ao criar pedido');
        }

        return response.json();
    },

    async updateOrderStatus(id: string, status: number): Promise<Order> {
        if (ENABLE_MOCK) {
            console.log(`Mocking updateOrderStatus for ${id} to ${status}`);
            await delay(500);
            return {
                id,
                customerName: "Mock Customer",
                platform: "iFood",
                items: [],
                status,
                date: new Date().toISOString()
            };
        }

        const { token } = authService.getStoredAuth();

        const response = await fetch(`${API_BASE_URL}/api/orders/${id}/status`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status }),
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Erro ao atualizar status do pedido' }));
            throw new Error(error.message || 'Erro ao atualizar status do pedido');
        }

        return response.json();
    }
};
