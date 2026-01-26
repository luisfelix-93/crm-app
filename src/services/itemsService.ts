import { MenuItem } from "../types";
import { authService } from "./authService";

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const ENABLE_MOCK = import.meta.env.VITE_ENABLE_MOCK === 'true';

// Mock delay to simulate network
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const itemsService = {
    async getItems(): Promise<MenuItem[]> {
        if (ENABLE_MOCK) {
            console.log('Mocking getItems');
            await delay(1000);
            return [
                {
                    id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
                    name: "X-Bacon",
                    description: "Hambúrguer com bacon e queijo",
                    price: 30.00,
                    imageUrl: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=200&h=200&fit=crop",
                    isAvailable: true,
                    createdAt: "2023-10-01T12:00:00Z"
                },
                {
                    id: "4fa85f64-5717-4562-b3fc-2c963f66afa7",
                    name: "Coca-Cola",
                    description: "Lata 350ml",
                    price: 6.00,
                    imageUrl: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200&h=200&fit=crop",
                    isAvailable: true,
                    createdAt: "2023-10-02T12:00:00Z"
                }
            ];
        }

        const { token } = authService.getStoredAuth();

        const response = await fetch(`${API_BASE_URL}/api/items`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Erro ao buscar itens' }));
            throw new Error(error.message || 'Erro ao buscar itens');
        }

        return response.json();
    },

    async createItem(item: MenuItem): Promise<MenuItem> {
        if (ENABLE_MOCK) {
            console.log('Mocking createItem', item);
            await delay(1000);
            return {
                ...item,
                id: 'mock-item-id-' + Math.random().toString(36).substring(7),
                createdAt: new Date().toISOString()
            };
        }

        const { token } = authService.getStoredAuth();

        const response = await fetch(`${API_BASE_URL}/api/items`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(item),
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Erro ao criar item' }));
            throw new Error(error.message || 'Erro ao criar item');
        }

        return response.json();
    },

    async updateItem(id: string, item: MenuItem): Promise<MenuItem> {
        if (ENABLE_MOCK) {
            console.log(`Mocking updateItem for ${id}`, item);
            await delay(500);
            return {
                ...item,
                id
            };
        }

        const { token } = authService.getStoredAuth();

        const response = await fetch(`${API_BASE_URL}/api/items/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(item),
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Erro ao atualizar item' }));
            throw new Error(error.message || 'Erro ao atualizar item');
        }

        return response.json();
    },

    async deleteItem(id: string): Promise<void> {
        if (ENABLE_MOCK) {
            console.log(`Mocking deleteItem for ${id}`);
            await delay(500);
            return;
        }

        const { token } = authService.getStoredAuth();

        const response = await fetch(`${API_BASE_URL}/api/items/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            },
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Erro ao remover item' }));
            throw new Error(error.message || 'Erro ao remover item');
        }
    }
};
