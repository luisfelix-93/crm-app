import * as signalR from "@microsoft/signalr";
import { Order, OrderStatus } from "../types";
import { authService } from "./authService";

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

class SignalRService {
    private connection: signalR.HubConnection | null = null;
    private orderCallbacks: ((order: Order) => void)[] = [];
    private orderStatusCallbacks: ((status: OrderStatus) => void)[] = [];

    async startConnection() {
        if (this.connection) return;

        const { token } = authService.getStoredAuth();
        if (!token) return;

        this.connection = new signalR.HubConnectionBuilder()
            .withUrl(`${API_BASE_URL}/hubs/orders`, {
                accessTokenFactory: () => token
            })
            .withAutomaticReconnect()
            .build();

        this.connection.on("NewOrderReceived", (order: Order) => {
            console.log("New Order Received:", order);
            this.orderCallbacks.forEach(cb => cb(order));
        });

        this.connection.on("OrderUpdated", (status: OrderStatus) => {
            console.log("Order Updated:", status);
            this.orderStatusCallbacks.forEach(cb => cb(status));
        });

        try {
            await this.connection.start();
            console.log("SignalR Connected");
        } catch (err) {
            console.error("SignalR Connection Error: ", err);
            // Retry logic could be added here
        }
    }

    onNewOrder(callback: (order: Order) => void) {
        this.orderCallbacks.push(callback);
    }

    onOrderUpdated(callback: (status: OrderStatus) => void) {
        this.orderStatusCallbacks.push(callback);
    }

    offNewOrder(callback: (order: Order) => void) {
        this.orderCallbacks = this.orderCallbacks.filter(cb => cb !== callback);
    }

    offOrderUpdated(callback: (status: OrderStatus) => void) {
        this.orderStatusCallbacks = this.orderStatusCallbacks.filter(cb => cb !== callback);
    }

    async stopConnection() {
        if (this.connection) {
            await this.connection.stop();
            this.connection = null;
        }
    }
}

export const signalrService = new SignalRService();
