import React, { useState } from 'react';
import { X, Bike, Store, Plus, Trash } from 'lucide-react';

interface OrderItem {
    id: number;
    name: string;
    quantity: number;
}

interface NewOrderData {
    customerName: string;
    type: 'Local' | 'Delivery';
    items: OrderItem[];
    total: number;
}

interface NewOrderModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (order: NewOrderData) => void;
    initialCustomerName?: string;
    initialType?: 'Local' | 'Delivery';
}

const NewOrderModal: React.FC<NewOrderModalProps> = ({ isOpen, onClose, onConfirm, initialCustomerName = '', initialType = 'Local' }) => {
    const [customerName, setCustomerName] = useState(initialCustomerName);
    const [orderType, setOrderType] = useState<'Local' | 'Delivery'>(initialType);
    const [items, setItems] = useState<OrderItem[]>([]);
    const [newItemName, setNewItemName] = useState('');
    const [newItemPrice, setNewItemPrice] = useState('');

    React.useEffect(() => {
        if (isOpen) {
            setCustomerName(initialCustomerName || '');
            setOrderType(initialType || 'Local');
            setItems([]);
        }
    }, [isOpen, initialCustomerName, initialType]);

    if (!isOpen) return null;

    const handleAddItem = () => {
        if (newItemName) {
            setItems([...items, { id: Date.now(), name: newItemName, quantity: 1 }]);
            setNewItemName('');
            setNewItemPrice('');
        }
    };

    const handleRemoveItem = (id: number) => {
        setItems(items.filter(i => i.id !== id));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!customerName || items.length === 0) return;

        onConfirm({
            customerName,
            type: orderType,
            items,
            total: items.length * 25 // Mock price calculation
        });

        // Reset form
        setCustomerName('');
        setOrderType('Local');
        setItems([]);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl transform transition-all">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Novo Pedido</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Order Type Toggle */}
                    <div className="flex p-1 bg-gray-100 rounded-lg">
                        <button
                            type="button"
                            onClick={() => setOrderType('Local')}
                            className={`flex-1 flex items-center justify-center py-2 text-sm font-medium rounded-md transition-all ${orderType === 'Local' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            <Store className="w-4 h-4 mr-2" />
                            Mesa / Local
                        </button>
                        <button
                            type="button"
                            onClick={() => setOrderType('Delivery')}
                            className={`flex-1 flex items-center justify-center py-2 text-sm font-medium rounded-md transition-all ${orderType === 'Delivery' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            <Bike className="w-4 h-4 mr-2" />
                            Delivery
                        </button>
                    </div>

                    {/* Customer Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Cliente</label>
                        <input
                            type="text"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            placeholder="Ex: João Silva"
                            required
                        />
                    </div>

                    {/* Items Section */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Itens do Pedido</label>
                        <div className="flex space-x-2 mb-3">
                            <input
                                type="text"
                                value={newItemName}
                                onChange={(e) => setNewItemName(e.target.value)}
                                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="Adicionar item..."
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddItem())}
                            />
                            <button
                                type="button"
                                onClick={handleAddItem}
                                className="bg-gray-100 text-gray-600 p-2 rounded-lg hover:bg-gray-200 transition-colors"
                            >
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>

                        {items.length > 0 && (
                            <div className="bg-gray-50 rounded-lg p-3 space-y-2 max-h-40 overflow-y-auto">
                                {items.map((item) => (
                                    <div key={item.id} className="flex justify-between items-center text-sm">
                                        <span className="text-gray-700">{item.name}</span>
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveItem(item.id)}
                                            className="text-red-400 hover:text-red-600"
                                        >
                                            <Trash className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Footer Actions */}
                    <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-50 rounded-lg transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-md transition-colors"
                        >
                            Criar Pedido
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NewOrderModal;
