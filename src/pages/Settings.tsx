import React, { useState } from 'react';
import { Save, AlertTriangle, CheckCircle, Bot, Zap, Store, Key } from 'lucide-react';

interface MarketplaceConfig {
    id: string;
    name: string;
    connected: boolean;
    clientId: string;
    clientSecret: string;
    merchantId?: string;
}

const Settings: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'integrations' | 'automation'>('integrations');

    const [marketplaces, setMarketplaces] = useState<MarketplaceConfig[]>([
        { id: 'ifood', name: 'iFood', connected: true, clientId: '********', clientSecret: '********', merchantId: '123456' },
        { id: 'ubereats', name: 'Uber Eats', connected: false, clientId: '', clientSecret: '' },
        { id: 'rappi', name: 'Rappi', connected: false, clientId: '', clientSecret: '' },
    ]);

    const [botEnabled, setBotEnabled] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const handleConnect = (id: string, data: Partial<MarketplaceConfig>) => {
        // Simulate connection logic
        setIsSaving(true);
        setTimeout(() => {
            setMarketplaces(marketplaces.map(m =>
                m.id === id ? { ...m, ...data, connected: true } : m
            ));
            setIsSaving(false);
        }, 1500);
    };

    const handleDisconnect = (id: string) => {
        setMarketplaces(marketplaces.map(m =>
            m.id === id ? { ...m, connected: false, clientId: '', clientSecret: '', merchantId: '' } : m
        ));
    };

    return (
        <div className="max-w-4xl mx-auto py-6 space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Configurações</h1>
                <p className="text-gray-500">Gerencie suas integrações e preferências de automação</p>
            </div>

            {/* Tabs */}
            <div className="flex space-x-4 border-b border-gray-200">
                <button
                    onClick={() => setActiveTab('integrations')}
                    className={`pb-4 px-2 text-sm font-medium transition-colors relative ${activeTab === 'integrations' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    <div className="flex items-center space-x-2">
                        <Store className="w-4 h-4" />
                        <span>Integrações</span>
                    </div>
                    {activeTab === 'integrations' && (
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>
                    )}
                </button>
                <button
                    onClick={() => setActiveTab('automation')}
                    className={`pb-4 px-2 text-sm font-medium transition-colors relative ${activeTab === 'automation' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    <div className="flex items-center space-x-2">
                        <Bot className="w-4 h-4" />
                        <span>Automação Inteligente</span>
                    </div>
                    {activeTab === 'automation' && (
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>
                    )}
                </button>
            </div>

            {/* Integrations Content */}
            {activeTab === 'integrations' && (
                <div className="space-y-6">
                    {marketplaces.map((mk) => (
                        <div key={mk.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center space-x-3">
                                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${mk.id === 'ifood' ? 'bg-red-50 text-red-600' :
                                            mk.id === 'ubereats' ? 'bg-green-50 text-green-600' :
                                                'bg-orange-50 text-orange-600'
                                        }`}>
                                        <Store className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-800">{mk.name}</h3>
                                        <div className="flex items-center space-x-2 mt-1">
                                            <span className={`w-2 h-2 rounded-full ${mk.connected ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                                            <span className={`text-sm ${mk.connected ? 'text-green-600 font-medium' : 'text-gray-500'}`}>
                                                {mk.connected ? 'Conectado' : 'Desconectado'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {mk.connected ? (
                                    <button
                                        onClick={() => handleDisconnect(mk.id)}
                                        className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg border border-red-200 transition-colors"
                                    >
                                        Desconectar
                                    </button>
                                ) : (
                                    <span className="px-3 py-1 bg-gray-100 text-gray-500 text-xs rounded-full font-medium">
                                        Requer configuração
                                    </span>
                                )}
                            </div>

                            {!mk.connected ? (
                                <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Client ID</label>
                                            <div className="relative">
                                                <input type="text" className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="Oauth Client ID" />
                                                <Key className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Client Secret</label>
                                            <div className="relative">
                                                <input type="password" className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="••••••••••••" />
                                                <Key className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                                            </div>
                                        </div>
                                    </div>
                                    {mk.id === 'ifood' && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Merchant ID</label>
                                            <input type="text" className="w-full md:w-1/2 px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="UUID da Loja" />
                                        </div>
                                    )}
                                    <div className="flex justify-end pt-2">
                                        <button
                                            onClick={() => handleConnect(mk.id, {})}
                                            disabled={isSaving}
                                            className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
                                        >
                                            {isSaving ? 'Conectando...' : 'Salvar e Conectar'}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-green-50 rounded-lg p-3 flex items-start space-x-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                                    <div>
                                        <h4 className="text-sm font-bold text-green-800">Sincronização Ativa</h4>
                                        <p className="text-xs text-green-700 mt-1">Última sincronização de cardápio e pedidos há 2 minutos.</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Automation Content */}
            {activeTab === 'automation' && (
                <div className="space-y-6">
                    <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-8 text-white relative overflow-hidden">
                        <div className="relative z-10 max-w-lg">
                            <Bot className="w-12 h-12 mb-4 text-white opacity-90" />
                            <h2 className="text-2xl font-bold mb-2">RestoBot AI (Em breve)</h2>
                            <p className="text-purple-100 mb-6">
                                Atendimento automático inteligente para responder dúvidas de clientes sobre cardápio, horários e status de pedidos.
                            </p>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                                    <Zap className="w-4 h-4 text-yellow-300" />
                                    <span className="text-sm font-medium">Respostas em &lt; 2s</span>
                                </div>
                                <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                                    <CheckCircle className="w-4 h-4 text-green-300" />
                                    <span className="text-sm font-medium">Integração Humanizada</span>
                                </div>
                            </div>
                        </div>

                        {/* Decorative circles */}
                        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 right-20 -mb-10 w-40 h-40 bg-purple-400 opacity-20 rounded-full blur-2xl"></div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-lg font-bold text-gray-800">Status do Bot</h3>
                                <p className="text-sm text-gray-500">Habilite para começar a configurar</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={botEnabled}
                                    onChange={() => setBotEnabled(!botEnabled)}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                            </label>
                        </div>

                        {botEnabled && (
                            <div className="space-y-4 pt-4 border-t border-gray-100 animate-in fade-in slide-in-from-top-2">
                                <div className="p-4 bg-yellow-50 text-yellow-800 rounded-lg flex items-start space-x-3">
                                    <AlertTriangle className="w-5 h-5 shrink-0" />
                                    <p className="text-sm">
                                        O módulo de configuração avançada de IA ainda não está disponível nesta versão.
                                        Aguarde as próximas atualizações para personalizar prompts e fluxos de conversa.
                                    </p>
                                </div>

                                <div className="opacity-50 pointer-events-none filter blur-[1px]">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-1">Tom de Voz</label>
                                            <select className="w-full border-gray-300 rounded-lg"><option>Formal</option><option>Divertido</option></select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-1">Modelo AI</label>
                                            <select className="w-full border-gray-300 rounded-lg"><option>GPT-4o</option><option>Claude 3.5</option></select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Settings;
