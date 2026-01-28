import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, Truck, AlertCircle, MoreHorizontal, Plus, RefreshCw } from 'lucide-react';
import NewOrderModal from '../components/NewOrderModal';
import { orderService } from '../services/orderService';
import { Order, OrderItem, OrderStatus } from '../types'; // Import OrderStatus
import { HubConnectionBuilder, HubConnection, LogLevel } from '@microsoft/signalr'; // SignalR imports

const ENABLE_MOCK = import.meta.env.VITE_ENABLE_MOCK === 'true';
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8081'; // Fallback or explicit env

const Orders: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [connection, setConnection] = useState<HubConnection | null>(null);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const data = await orderService.getOrders();
            setOrders(data);
            setError(null);
        } catch (err: any) {
            setError(err.message || 'Erro ao carregar pedidos');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // SignalR Connection Effect
    useEffect(() => {
        if (ENABLE_MOCK) return;

        const newConnection = new HubConnectionBuilder()
            .withUrl(`${API_BASE_URL}/hubs/orders`)
            .withAutomaticReconnect()
            .configureLogging(LogLevel.Information)
            .build();

        setConnection(newConnection);
    }, []);

    useEffect(() => {
        if (connection) {
            connection.start()
                .then(() => {
                    console.log('SignalR Connected!');

                    connection.on('NewOrderReceived', (order: Order) => {
                        console.log('NewOrderReceived', order);
                        setOrders(prev => [order, ...prev]);
                    });

                    // Assuming payload is (orderId: string, status: number) 
                    // Adjusting based on document ambiguity - fallback to manual refresh if needed
                    connection.on('OrderUpdated', (orderId: string, status: number) => {
                        console.log('OrderUpdated', orderId, status);
                        setOrders(prev => prev.map(o =>
                            o.id === orderId ? { ...o, status } : o
                        ));
                    });
                })
                .catch(e => console.log('Connection failed: ', e));

            return () => {
                connection.stop();
            };
        }
    }, [connection]);


    const moveOrder = async (orderId: string, nextStatus: number) => {
        try {
            // Optimistic update
            setOrders(prev => prev.map(o =>
                o.id === orderId ? { ...o, status: nextStatus } : o
            ));

            await orderService.updateOrderStatus(orderId, nextStatus);
        } catch (err) {
            // Revert on error
            console.error('Failed to update status', err);
            fetchOrders();
            alert('Falha ao atualizar status do pedido');
        }
    };

    const handleNewOrder = async (data: any) => {
        try {
            const newOrder: Order = {
                customerName: data.customerName,
                platform: data.type, // Mapping 'Local'/'Delivery' to platform
                items: data.items.map((item: any) => ({
                    name: item.name,
                    quantity: item.quantity,
                    price: 25.00 // Default price as modal doesn't provide it per item yet
                })),
                amount: data.total,
                status: OrderStatus.NEW, // New
                date: new Date().toISOString()
            };

            const createdOrder = await orderService.createOrder(newOrder);
            // If SignalR is connected, we might receive the event too, so we could duplicate
            // However, usually the creator doesn't need to wait for the event if the API returns the object
            // To avoid duplication, check if it already exists or rely on ID uniqueness
            setOrders(prev => {
                const exists = prev.find(o => o.id === createdOrder.id);
                if (exists) return prev;
                return [createdOrder, ...prev];
            });
            setIsModalOpen(false);
        } catch (err: any) {
            alert('Erro ao criar pedido: ' + err.message);
        }
    };

    const calculateTimeElapsed = (dateString?: string) => {
        if (!dateString) return '0 min';
        const start = new Date(dateString).getTime();
        const now = new Date().getTime();
        const diffInMinutes = Math.floor((now - start) / 60000);

        if (diffInMinutes < 60) return `${diffInMinutes} min`;
        const hours = Math.floor(diffInMinutes / 60);
        const mins = diffInMinutes % 60;
        return `${hours}h ${mins}m`;
    };

    // 0: New, 1: Preparing, 2: Ready, 3: Delivery, 4: Completed, 5: Cancelled
    const Column = ({ title, status, icon: Icon, color }: { title: string, status: number, icon: any, color: string }) => {
        const columnOrders = orders.filter(o => o.status === status);

        return (
            <div className="flex-1 flex flex-col min-w-[300px] bg-gray-50 rounded-xl p-4 h-full">
                <div className={`flex items-center justify-between mb-4 pb-2 border-b-2 ${color}`}>
                    <div className="flex items-center space-x-2">
                        <Icon className="w-5 h-5 text-gray-600" />
                        <h3 className="font-bold text-gray-700">{title}</h3>
                    </div>
                    <span className="bg-white px-2 py-0.5 rounded-full text-sm font-bold text-gray-600 shadow-sm border border-gray-100">
                        {columnOrders.length}
                    </span>
                </div>

                <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                    {columnOrders.map(order => (
                        <div key={order.id || Math.random()} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex items-center space-x-2">
                                    <span className={`text-xs font-bold px-2 py-1 rounded ${order.platform === 'iFood' ? 'bg-red-100 text-red-700' :
                                        order.platform === 'Uber Eats' ? 'bg-green-100 text-green-700' :
                                            'bg-orange-100 text-orange-700'
                                        }`}>
                                        {order.platform}
                                    </span>
                                    <span className="font-bold text-gray-800">#{order.id?.substring(0, 8)}</span>
                                </div>
                                <div className="flex items-center text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
                                    <Clock className="w-3 h-3 mr-1" />
                                    {calculateTimeElapsed(order.date)}
                                </div>
                            </div>

                            <h4 className="font-semibold text-gray-900 mb-2 truncate">{order.customerName}</h4>

                            <div className="space-y-1 mb-4 border-t border-b border-gray-50 py-2">
                                {order.items?.map((item, idx) => (
                                    <div key={idx} className="text-sm text-gray-600 flex justify-between">
                                        <span>
                                            <span className="font-bold mr-1">{item.quantity}x</span>
                                            {item.name}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-between items-center mt-3">
                                <span className="font-bold text-gray-800">R$ {order.amount?.toFixed(2)}</span>

                                <div className="flex space-x-2">
                                    {status !== OrderStatus.DELIVERY && ( // Not Delivery
                                        <button
                                            onClick={() => {
                                                const nextStatus = status === OrderStatus.NEW ? OrderStatus.PREPARING : status === OrderStatus.PREPARING ? OrderStatus.READY : OrderStatus.DELIVERY;
                                                if (order.id) moveOrder(order.id, nextStatus);
                                            }}
                                            className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors"
                                        >
                                            {status === OrderStatus.NEW ? 'Aceitar' : status === OrderStatus.PREPARING ? 'Pronto' : 'Entregar'}
                                        </button>
                                    )}
                                    <button className="p-1.5 text-gray-400 hover:bg-gray-50 rounded-lg">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {columnOrders.length === 0 && (
                        <div className="text-center py-8 text-gray-400 text-sm">
                            Nenhum pedido nesta etapa
                        </div>
                    )}
                </div>
            </div>
        );
    };
}
export default Orders;
