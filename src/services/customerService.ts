import { Customer, Message } from "../types";
import { authService } from "./authService";

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const ENABLE_MOCK = import.meta.env.VITE_ENABLE_MOCK === 'true';

// Mock delay to simulate network
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const customerService = {
    async getCustomers(): Promise<Customer[]> {
        if (ENABLE_MOCK) {
            console.log('Mocking getCustomers');
            await delay(1000);

            return [
                {
                    id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
                    name: "Carlos Silva",
                    avatarUrl: "https://ui-avatars.com/api/?name=Carlos+Silva",
                    source: "Ifood",
                    lastMessage: "Onde está meu pedido?",
                    time: "14:30",
                    unreadMessagesCount: 2,
                    status: "offline"
                },
                {
                    id: "4fa85f64-5717-4562-b3fc-2c963f66afa7",
                    name: "Maria Oliveira",
                    avatarUrl: "https://ui-avatars.com/api/?name=Maria+Oliveira",
                    source: "Uber Eats",
                    lastMessage: "Obrigada!",
                    time: "14:35",
                    unreadMessagesCount: 0,
                    status: "online"
                }
            ];
        }

        const { token } = authService.getStoredAuth();

        const response = await fetch(`${API_BASE_URL}/api/customers`, { // keeping the typo as per docs
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Erro ao buscar clientes' }));
            throw new Error(error.message || 'Erro ao buscar clientes');
        }

        return response.json();
    },

    async getChatHistory(customerId: number | string): Promise<Message[]> {
        if (ENABLE_MOCK) {
            console.log('Mocking getChatHistory for', customerId);
            await delay(500);
            return [
                { id: '1', text: 'Olá, bom dia! Fiz um pedido agora pouco.', sender: 'other', time: '10:28' },
                { id: '2', text: 'Gostaria de saber se já saiu para entrega.', sender: 'other', time: '10:29' },
                { id: '3', text: 'Bom dia! Seu pedido está sendo preparado neste momento.', sender: 'me', time: '10:30' },
            ];
        }

        // Assumption: Endpoint exists
        const { token } = authService.getStoredAuth();
        const response = await fetch(`${API_BASE_URL}/api/customers/${customerId}/messages`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        });

        if (!response.ok) {
            return []; // Fail gracefully for now
        }

        return response.json();
    },

    async sendMessage(customerId: number | string, text: string): Promise<Message> {
        if (ENABLE_MOCK) {
            console.log('Mocking sendMessage', customerId, text);
            await delay(500);
            return {
                id: Date.now().toString(),
                text,
                sender: 'me',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
        }

        const { token } = authService.getStoredAuth();
        const response = await fetch(`${API_BASE_URL}/api/customers/${customerId}/messages`, {
            method: 'POST',
            body: JSON.stringify({ text }),
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        });

        if (!response.ok) {
            throw new Error('Falha ao enviar mensagem');
        }
        return response.json();
    }
};
