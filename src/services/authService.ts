import { AuthResponse, LoginData, RegisterData, User } from "../types";

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const ENABLE_MOCK = import.meta.env.VITE_ENABLE_MOCK === 'true';

// Mock delay to simulate network
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
    async login(data: LoginData): Promise<AuthResponse> {
        if (ENABLE_MOCK) {
            console.log('Mocking login for:', data.pEmail);
            await delay(1000);

            // Simulate successful login if email is not "error@test.com"
            if (data.pEmail === 'error@test.com') {
                throw new Error('Credenciais inválidas');
            }

            return {
                token: 'mock-jwt-token-' + Math.random().toString(36).substring(7),
                user: {
                    id: 'mock-id-1',
                    name: 'Usuário Demo',
                    email: data.pEmail,
                    role: 'admin'
                }
            };
        }

        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Erro ao fazer login');
        }

        return response.json();
    },

    async register(data: RegisterData): Promise<{ user: User }> {
        if (ENABLE_MOCK) {
            console.log('Mocking registration for:', data.pEmail);
            await delay(1000);

            return {
                user: {
                    id: 'mock-id-' + Math.random().toString(36).substring(7),
                    name: data.pName,
                    email: data.pEmail,
                    role: data.pRole
                }
            };
        }

        const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Erro ao registrar usuário');
        }

        return response.json();
    },

    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    setStoredAuth(token: string, user: User) {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
    },

    getStoredAuth(): { token: string | null; user: User | null } {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');
        return {
            token,
            user: userStr ? JSON.parse(userStr) : null
        };
    }
};
