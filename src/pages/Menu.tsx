import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, ExternalLink } from 'lucide-react';
import { itemsService } from '../services/itemsService';
import { MenuItem } from '../types';
import MenuItemModal from '../components/MenuItemModal';

const Menu: React.FC = () => {
    const [items, setItems] = useState<MenuItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [actionLoading, setActionLoading] = useState(false);

    const fetchItems = async () => {
        try {
            setLoading(true);
            const data = await itemsService.getItems();
            setItems(data);
        } catch (err: any) {
            setError(err.message || 'Erro ao carregar itens');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleCreate = async (item: MenuItem) => {
        try {
            setActionLoading(true);
            const newItem = await itemsService.createItem(item);
            setItems([...items, newItem]);
            setIsModalOpen(false);
        } catch (err: any) {
            alert('Erro ao criar item: ' + err.message);
        } finally {
            setActionLoading(false);
        }
    };

    const handleUpdate = async (item: MenuItem) => {
        if (!selectedItem?.id) return;
        try {
            setActionLoading(true);
            const updatedItem = await itemsService.updateItem(selectedItem.id, item);
            setItems(items.map(i => i.id === updatedItem.id ? updatedItem : i));
            setIsModalOpen(false);
            setSelectedItem(null);
        } catch (err: any) {
            alert('Erro ao atualizar item: ' + err.message);
        } finally {
            setActionLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Tem certeza que deseja remover este item?')) return;
        try {
            await itemsService.deleteItem(id);
            setItems(items.filter(i => i.id !== id));
        } catch (err: any) {
            alert('Erro ao remover item: ' + err.message);
        }
    };

    const openModal = (item?: MenuItem) => {
        setSelectedItem(item || null);
        setIsModalOpen(true);
    };

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Cardápio</h1>
                    <p className="text-gray-500">Gerencie os itens do seu cardápio</p>
                </div>
                <button
                    onClick={() => openModal()}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all font-medium"
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Adicionar Item
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Buscar itens..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 overflow-y-auto pb-4">
                {filteredItems.map(item => (
                    <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all group">
                        <div className="relative h-48">
                            <img
                                src={item.imageUrl}
                                alt={item.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-2 right-2">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${item.isAvailable
                                    ? 'bg-green-100 text-green-700 border-green-200'
                                    : 'bg-red-100 text-red-700 border-red-200'
                                    }`}>
                                    {item.isAvailable ? 'Disponível' : 'Indisponível'}
                                </span>
                            </div>
                        </div>

                        <div className="p-5">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-lg text-gray-800 line-clamp-1">{item.name}</h3>
                                <span className="font-bold text-blue-600">
                                    R$ {item.price.toFixed(2)}
                                </span>
                            </div>

                            <p className="text-gray-500 text-sm mb-4 line-clamp-2 h-10">
                                {item.description}
                            </p>

                            <div className="flex gap-2 pt-4 border-t border-gray-50">
                                <button
                                    onClick={() => openModal(item)}
                                    className="flex-1 flex items-center justify-center px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium text-sm"
                                >
                                    <Edit2 className="w-4 h-4 mr-2" />
                                    Editar
                                </button>
                                <button
                                    onClick={() => item.id && handleDelete(item.id)}
                                    className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {filteredItems.length === 0 && !loading && (
                    <div className="col-span-full flex flex-col items-center justify-center py-12 text-gray-500">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                            <Search className="w-8 h-8 text-gray-400" />
                        </div>
                        <p className="text-lg font-medium">Nenhum item encontrado</p>
                        <p className="text-sm">Tente buscar por outro termo ou adicione um novo item.</p>
                    </div>
                )}
            </div>

            <MenuItemModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={selectedItem ? handleUpdate : handleCreate}
                initialData={selectedItem}
                isLoading={actionLoading}
            />
        </div>
    );
};

export default Menu;
