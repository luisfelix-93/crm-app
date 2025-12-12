import React, { useState } from 'react';
import { Search, MoreVertical, Phone, Video, Paperclip, Send, Smile, Info, ShoppingBag } from 'lucide-react';
import NewOrderModal from '../components/NewOrderModal';

interface Message {
    id: number;
    text: string;
    sender: 'me' | 'other';
    time: string;
}

interface Customer {
    id: number;
    name: string;
    avatar: string;
    lastMessage: string;
    time: string;
    unread: number;
    status: 'online' | 'offline';
    source: 'iFood' | 'Uber Eats' | 'Rappi';
}

const Customers: React.FC = () => {
    const [activeChat, setActiveChat] = useState<number>(1);
    const [inputValue, setInputValue] = useState('');
    const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

    // Mock Data
    const customers: Customer[] = [
        { id: 1, name: 'Ana Silva', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', lastMessage: 'Meu pedido está atrasado?', time: '10:30', unread: 2, status: 'online', source: 'iFood' },
        { id: 2, name: 'Carlos Santos', avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', lastMessage: 'Obrigado pela entrega rápida!', time: 'Ontem', unread: 0, status: 'offline', source: 'Uber Eats' },
        { id: 3, name: 'Marina Costa', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', lastMessage: 'Gostaria de pedir molho extra', time: 'Ontem', unread: 0, status: 'offline', source: 'Rappi' },
        { id: 4, name: 'Roberto Almeida', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', lastMessage: 'O cupom não funcionou', time: 'Terça', unread: 0, status: 'offline', source: 'iFood' },
    ];

    const messages: Record<number, Message[]> = {
        1: [
            { id: 1, text: 'Olá, bom dia! Fiz um pedido agora pouco.', sender: 'other', time: '10:28' },
            { id: 2, text: 'Gostaria de saber se já saiu para entrega.', sender: 'other', time: '10:29' },
            { id: 3, text: 'Bom dia, Ana! Seu pedido está sendo preparado neste momento.', sender: 'me', time: '10:30' },
            { id: 4, text: 'Meu pedido está atrasado?', sender: 'other', time: '10:30' },
        ],
        2: [],
        3: [],
        4: []
    };

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;
        // Logica de envio (mock)
        console.log('Enviando:', inputValue);
        setInputValue('');
    };

    const currentCustomer = customers.find(c => c.id === activeChat);
    const currentMessages = messages[activeChat] || [];

    return (
        <div className="flex bg-white rounded-xl shadow-sm border border-gray-200 h-[calc(100vh-140px)] overflow-hidden">
            {/* Sidebar List */}
            <div className="w-1/3 border-r border-gray-200 flex flex-col bg-white">
                <div className="p-4 border-b border-gray-200">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Buscar ou iniciar nova conversa"
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                        />
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {customers.map((customer) => (
                        <button
                            key={customer.id}
                            onClick={() => setActiveChat(customer.id)}
                            className={`w-full flex items-center p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 ${activeChat === customer.id ? 'bg-blue-50 hover:bg-blue-50' : ''
                                }`}
                        >
                            <div className="relative">
                                <img
                                    src={customer.avatar}
                                    alt={customer.name}
                                    className="w-12 h-12 rounded-full object-cover"
                                />
                                {customer.status === 'online' && (
                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                                )}
                            </div>
                            <div className="ml-4 flex-1 text-left">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-semibold text-gray-900">{customer.name}</h3>
                                    <span className="text-xs text-gray-400">{customer.time}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <p className="text-sm text-gray-500 truncate w-32">{customer.lastMessage}</p>
                                    {customer.unread > 0 && (
                                        <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                                            {customer.unread}
                                        </span>
                                    )}
                                </div>
                                <div className="mt-1">
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded border ${customer.source === 'iFood' ? 'bg-red-50 text-red-600 border-red-100' :
                                        customer.source === 'Uber Eats' ? 'bg-green-50 text-green-600 border-green-100' :
                                            'bg-orange-50 text-orange-600 border-orange-100'
                                        }`}>
                                        {customer.source}
                                    </span>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col bg-[#F8FAFC]">
                {/* Chat Header */}
                <div className="h-16 flex items-center justify-between px-6 bg-white border-b border-gray-200">
                    <div className="flex items-center">
                        <img
                            src={currentCustomer?.avatar}
                            alt={currentCustomer?.name}
                            className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="ml-3">
                            <h3 className="font-bold text-gray-900">{currentCustomer?.name}</h3>
                            <p className="text-xs text-green-500 flex items-center">
                                {currentCustomer?.status === 'online' ? 'Online agora' : 'Offline'}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4 text-gray-400">
                        <button
                            onClick={() => setIsOrderModalOpen(true)}
                            className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
                            title="Criar Pedido para este cliente"
                        >
                            <ShoppingBag className="w-4 h-4" />
                            <span className="text-xs font-bold">Novo Pedido</span>
                        </button>
                        <div className="h-6 w-px bg-gray-200 mx-2"></div>
                        <button className="hover:text-gray-600"><Search className="w-5 h-5" /></button>
                        <button className="hover:text-gray-600"><Phone className="w-5 h-5" /></button>
                        <button className="hover:text-gray-600"><Video className="w-5 h-5" /></button>
                        <button className="hover:text-gray-600"><Info className="w-5 h-5" /></button>
                        <button className="hover:text-gray-600"><MoreVertical className="w-5 h-5" /></button>
                    </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50 bg-opacity-50" style={{ backgroundImage: 'radial-gradient(#E2E8F0 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                    {currentMessages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-[70%] rounded-2xl px-4 py-2 shadow-sm ${msg.sender === 'me'
                                    ? 'bg-blue-600 text-white rounded-br-none'
                                    : 'bg-white text-gray-800 rounded-bl-none'
                                    }`}
                            >
                                <p className="text-sm">{msg.text}</p>
                                <p
                                    className={`text-[10px] mt-1 text-right ${msg.sender === 'me' ? 'text-blue-200' : 'text-gray-400'
                                        }`}
                                >
                                    {msg.time}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Input Area */}
                <div className="px-4 py-4 bg-white border-t border-gray-200">
                    <form onSubmit={handleSendMessage} className="flex items-end space-x-2">
                        <button type="button" className="p-2 text-gray-400 hover:text-gray-600">
                            <Paperclip className="w-5 h-5" />
                        </button>
                        <div className="flex-1 bg-gray-100 rounded-xl flex items-center px-4 py-2">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Digite sua mensagem..."
                                className="flex-1 bg-transparent border-none focus:ring-0 text-sm focus:outline-none"
                            />
                            <button type="button" className="ml-2 text-gray-400 hover:text-gray-600">
                                <Smile className="w-5 h-5" />
                            </button>
                        </div>
                        <button
                            type="submit"
                            disabled={!inputValue.trim()}
                            className={`p-3 rounded-full shadow-md transition-all ${inputValue.trim()
                                ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg'
                                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </div>


            {/* Modal */}
            <NewOrderModal
                isOpen={isOrderModalOpen}
                onClose={() => setIsOrderModalOpen(false)}
                onConfirm={(data) => {
                    console.log('Order Created:', data);
                    // In a real app we would add this to the Orders context/state
                    setIsOrderModalOpen(false);
                }}
                initialCustomerName={currentCustomer?.name}
                initialType="Delivery"
            />
        </div >
    );
};

export default Customers;
