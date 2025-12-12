import React, { useState } from 'react';
import { Clock, CheckCircle, Truck, AlertCircle, MoreHorizontal } from 'lucide-react';
import NewOrderModal from '../components/NewOrderModal';
import { Plus } from 'lucide-react';

interface OrderItem {
    id: number;
    name: string;
    quantity: number;
    notes?: string;
}

interface Order {
    id: string;
    platform: 'iFood' | 'Uber Eats' | 'Rappi' | 'Local' | 'Delivery';
    customerName: string;
    status: 'new' | 'preparing' | 'ready' | 'delivery';
    timeElapsed: string;
    total: number;
    items: OrderItem[];
}

const Orders: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Mock Data
    const [orders, setOrders] = useState<Order[]>([
        {
            id: '#4581',
            platform: 'iFood',
            customerName: 'João Silva',
            status: 'new',
            timeElapsed: '2 min',
            total: 45.90,
            items: [
                { id: 1, name: 'X-Bacon Artesanal', quantity: 2, notes: 'Sem cebola' },
                { id: 2, name: 'Coca-Cola 350ml', quantity: 2 }
            ]
        },
        {
            id: '#4580',
            platform: 'Uber Eats',
            customerName: 'Maria Oliveira',
            status: 'preparing',
            timeElapsed: '12 min',
            total: 82.50,
            items: [
                { id: 3, name: 'Pizza Calabresa M', quantity: 1 },
                { id: 4, name: 'Pizza 4 Queijos M', quantity: 1 }
            ]
        },
        {
            id: '#4579',
            platform: 'Rappi',
            customerName: 'Pedro Santos',
            status: 'ready',
            timeElapsed: '25 min',
            total: 32.00,
            items: [
                { id: 5, name: 'Açaí 500ml', quantity: 1, notes: 'Com leite em pó e paçoca' }
            ]
        },
        {
            id: '#4578',
            platform: 'iFood',
            customerName: 'Ana Costa',
            status: 'new',
            timeElapsed: '5 min',
            total: 54.90,
            items: [
                { id: 6, name: 'Combo Casal Burguer', quantity: 1 }
            ]
        },
        {
            id: '#4577',
            platform: 'iFood',
            customerName: 'Lucas Ferreira',
            status: 'delivery',
            timeElapsed: '45 min',
            total: 112.00,
            items: [
                { id: 7, name: 'Combo Família', quantity: 1 }
            ]
        }
    ]);

    const moveOrder = (orderId: string, newStatus: Order['status']) => {
        setOrders(orders.map(order =>
            order.id === orderId ? { ...order, status: newStatus } : order
        ));
    };

    const handleNewOrder = (data: any) => {
        const newOrder: Order = {
            id: `#${Math.floor(Math.random() * 1000) + 4000}`,
            platform: data.type,
            customerName: data.customerName,
            status: 'new',
            timeElapsed: 'Agora',
            total: data.total,
            items: data.items
        };
        setOrders([newOrder, ...orders]);
        setIsModalOpen(false);
    };

    const getStatusColor = (status: Order['status']) => {
        switch (status) {
            case 'new': return 'bg-red-50 border-red-100';
            case 'preparing': return 'bg-yellow-50 border-yellow-100';
            case 'ready': return 'bg-green-50 border-green-100';
            case 'delivery': return 'bg-gray-50 border-gray-100';
        }
    };

    const Column = ({ title, status, icon: Icon, color }: { title: string, status: Order['status'], icon: any, color: string }) => {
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
                        <div key={order.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex items-center space-x-2">
                                    <span className={`text-xs font-bold px-2 py-1 rounded ${order.platform === 'iFood' ? 'bg-red-100 text-red-700' :
                                        order.platform === 'Uber Eats' ? 'bg-green-100 text-green-700' :
                                            'bg-orange-100 text-orange-700'
                                        }`}>
                                        {order.platform}
                                    </span>
                                    <span className="font-bold text-gray-800">{order.id}</span>
                                </div>
                                <div className="flex items-center text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
                                    <Clock className="w-3 h-3 mr-1" />
                                    {order.timeElapsed}
                                </div>
                            </div>

                            <h4 className="font-semibold text-gray-900 mb-2 truncate">{order.customerName}</h4>

                            <div className="space-y-1 mb-4 border-t border-b border-gray-50 py-2">
                                {order.items.map(item => (
                                    <div key={item.id} className="text-sm text-gray-600 flex justify-between">
                                        <span>
                                            <span className="font-bold mr-1">{item.quantity}x</span>
                                            {item.name}
                                        </span>
                                    </div>
                                ))}
                                {order.items.some(i => i.notes) && (
                                    <p className="text-xs text-orange-600 mt-1 flex items-center">
                                        <AlertCircle className="w-3 h-3 mr-1" />
                                        Ver observações
                                    </p>
                                )}
                            </div>

                            <div className="flex justify-between items-center mt-3">
                                <span className="font-bold text-gray-800">R$ {order.total.toFixed(2)}</span>

                                <div className="flex space-x-2">
                                    {status !== 'delivery' && (
                                        <button
                                            onClick={() => {
                                                const nextStatus = status === 'new' ? 'preparing' : status === 'preparing' ? 'ready' : 'delivery';
                                                moveOrder(order.id, nextStatus);
                                            }}
                                            className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors"
                                        >
                                            {status === 'new' ? 'Aceitar' : status === 'preparing' ? 'Pronto' : 'Entregar'}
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

    return (
        <div className="flex flex-col h-[calc(100vh-140px)]">
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Gestão de Pedidos</h1>
                    <p className="text-gray-500">Acompanhamento em tempo real</p>
                </div>
                <div className="flex space-x-4 items-center">
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
                    >
                        <Plus className="w-5 h-5" />
                        <span>Novo Pedido</span>
                    </button>
                    <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                        <span className="text-xs text-gray-500 uppercase font-bold block">Tempo Médio</span>
                        <span className="font-bold text-lg text-gray-800">18 min</span>
                    </div>
                    <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                        <span className="text-xs text-gray-500 uppercase font-bold block">Pendentes</span>
                        <span className="font-bold text-lg text-red-600">2</span>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-x-auto pb-4">
                <div className="flex space-x-4 h-full min-w-[1000px]">
                    <Column title="Novos" status="new" icon={AlertCircle} color="border-red-500" />
                    <Column title="Em Preparo" status="preparing" icon={Clock} color="border-yellow-500" />
                    <Column title="Pronto" status="ready" icon={CheckCircle} color="border-green-500" />
                    <Column title="Em Entrega" status="delivery" icon={Truck} color="border-gray-400" />
                </div>

                <NewOrderModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onConfirm={handleNewOrder}
                />
            </div>
        </div>
    );
};

export default Orders;
