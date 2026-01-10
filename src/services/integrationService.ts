import { SaveIntegrationRequest } from "../types";
import { authService } from "./authService";

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const ENABLE_MOCK = import.meta.env.VITE_ENABLE_MOCK === 'true';

// Mock delay to simulate network
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const integrationService = {
    async saveIntegration(data: SaveIntegrationRequest): Promise<{ message: string }> {
        if (ENABLE_MOCK) {
            console.log('Mocking saveIntegration', data);
            await delay(1000);
            return {
                message: "Integração salva com sucesso!"
            };
        }

        const { token } = authService.getStoredAuth();

        const response = await fetch(`${API_BASE_URL}/api/integrations`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Erro ao salvar integração' }));
            throw new Error(error.message || 'Erro ao salvar integração');
        }

        return response.json();
    }
};
