import React, { useState, useEffect, useMemo } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { RefreshCw, TrendingUp, TrendingDown, DollarSign, Calendar, Filter, ShoppingBag, Users } from 'lucide-react';
import { financeService } from '../services/financeService';
import { FinancialTransaction, DashboardReport, BillingByChannel } from '../types';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];
const MARKETPLACE_COLORS: Record<string, string> = {
    'iFood': '#EA1D2C',
    'Uber Eats': '#06C167',
    'Rappi': '#F7B731',
    'Venda Direta': '#3B82F6'
};

const Finances: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const [transactions, setTransactions] = useState<FinancialTransaction[]>([]);
    const [report, setReport] = useState<DashboardReport | null>(null);
    const [channelReport, setChannelReport] = useState<BillingByChannel[]>([]);

    // Date Filters
    const [startDate, setStartDate] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0]);
    const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [transData, reportData, channelData] = await Promise.all([
                financeService.getTransactions(startDate, endDate),
                financeService.getDashboardReport(),
                financeService.getBillingByChannel()
            ]);

            setTransactions(transData);
            setReport(reportData);
            setChannelReport(channelData);
        } catch (error) {
            console.error('Error loading finance data:', error);
        } finally {
            setLoading(false);
        }
    };

    // Calculate/Aggregate Data for Charts

    // Revenue Evolution (AreaChart) from Transaction History
    const revenueData = useMemo(() => {
        const data: Record<string, number> = {};
        // Initialize days in range could be better, but greedy approach for now
        transactions.filter(t => t.type === 'income').forEach(t => {
            const dateStr = new Date(t.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
            data[dateStr] = (data[dateStr] || 0) + t.amount;
        });
        return Object.entries(data)
            .map(([name, valor]) => ({ name, valor }))
            .sort((a, b) => a.name.localeCompare(b.name)); // Basic sort, DD/MM works if within same year/month structure mostly
    }, [transactions]);

    // Hourly Data (Mock for now as per plan)
    const hourlyData = [
        { hour: '11:00', orders: 12 },
        { hour: '12:00', orders: 45 },
        { hour: '13:00', orders: 38 },
        { hour: '14:00', orders: 15 },
        { hour: '18:00', orders: 25 },
        { hour: '19:00', orders: 55 },
        { hour: '20:00', orders: 62 },
        { hour: '21:00', orders: 48 },
        { hour: '22:00', orders: 30 },
    ];

    // Helper for KPI
    const totalOrders = channelReport.reduce((acc, curr) => acc + curr.transactionCount, 0);
    const ticketMedio = totalOrders > 0 && report ? report.totalIncome / totalOrders : 0;

    return (
        <div className="p-6 space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Financeiro & Analytics</h1>
                    <p className="text-gray-600">Visão geral de receitas, despesas e performance</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1.5 shadow-sm">
                        <Calendar className="w-4 h-4 text-gray-400 ml-2" />
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="border-none text-sm text-gray-600 focus:ring-0"
                        />
                        <span className="text-gray-300 mx-1">to</span>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="border-none text-sm text-gray-600 focus:ring-0"
                        />
                    </div>

                    <button
                        onClick={loadData}
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium"
                    >
                        <Filter className="w-4 h-4 mr-2" />
                        Filtrar
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Income */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Receita Total</p>
                            {loading ? <div className="h-8 w-24 bg-gray-100 animate-pulse rounded mt-1"></div> : (
                                <h3 className="text-2xl font-bold text-gray-800 mt-1">R$ {report?.totalIncome.toFixed(2)}</h3>
                            )}
                        </div>
                        <div className="p-2 bg-green-50 rounded-lg">
                            <DollarSign className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                </div>

                {/* Expenses */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Despesas</p>
                            {loading ? <div className="h-8 w-24 bg-gray-100 animate-pulse rounded mt-1"></div> : (
                                <h3 className="text-2xl font-bold text-gray-800 mt-1">R$ {report?.totalExpense.toFixed(2)}</h3>
                            )}
                        </div>
                        <div className="p-2 bg-red-50 rounded-lg">
                            <TrendingDown className="w-6 h-6 text-red-600" />
                        </div>
                    </div>
                </div>

                {/* Balance */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Saldo Líquido</p>
                            {loading ? <div className="h-8 w-24 bg-gray-100 animate-pulse rounded mt-1"></div> : (
                                <h3 className={`text-2xl font-bold mt-1 ${report && report.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    R$ {report?.balance.toFixed(2)}
                                </h3>
                            )}
                        </div>
                        <div className="p-2 bg-blue-50 rounded-lg">
                            <TrendingUp className="w-6 h-6 text-blue-600" />
                        </div>
                    </div>
                </div>

                {/* Ticket Average */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Ticket Médio</p>
                            {loading ? <div className="h-8 w-24 bg-gray-100 animate-pulse rounded mt-1"></div> : (
                                <h3 className="text-2xl font-bold text-gray-800 mt-1">R$ {ticketMedio.toFixed(2)}</h3>
                            )}
                        </div>
                        <div className="p-2 bg-purple-50 rounded-lg">
                            <DollarSign className="w-6 h-6 text-purple-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Revenue Evolution (Merged from Analytics) */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
                    <h2 className="text-lg font-bold text-gray-800 mb-4">Evolução da Receita</h2>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} tickFormatter={(value) => `R$${value}`} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                    formatter={(value: number) => [`R$ ${value.toFixed(2)}`, 'Receita']}
                                />
                                <Area type="monotone" dataKey="valor" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Marketplace Split */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold text-gray-800 mb-4">Faturamento por Canal</h2>
                    <div className="h-64">
                        {loading ? <div className="h-full w-full bg-gray-50 animate-pulse rounded"></div> : (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={channelReport}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="totalAmount"
                                        nameKey="channel"
                                    >
                                        {channelReport.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={MARKETPLACE_COLORS[entry.channel] || COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value: number) => [`R$ ${value.toFixed(2)}`, 'Faturamento']} />
                                    <Legend layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{ paddingTop: '20px' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                    {/* Legend detail if needed */}
                </div>

                {/* Hourly Volume (Mocked) */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-3">
                    <h2 className="text-lg font-bold text-gray-800 mb-4">Pico de Vendas por Hora (Estimado)</h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={hourlyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
                                <Tooltip
                                    cursor={{ fill: '#F3F4F6' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                />
                                <Bar dataKey="orders" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Transaction Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                    <h3 className="font-bold text-gray-800">Transações Recentes</h3>
                </div>

                {loading ? (
                    <div className="p-10 text-center text-gray-500">Carregando transações...</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                                    <th className="px-6 py-3 font-semibold">Data</th>
                                    <th className="px-6 py-3 font-semibold">Descrição</th>
                                    <th className="px-6 py-3 font-semibold">Canal</th>
                                    <th className="px-6 py-3 font-semibold">Tipo</th>
                                    <th className="px-6 py-3 font-semibold text-right">Valor</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {transactions.map(t => (
                                    <tr key={t.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-gray-600 text-sm">{new Date(t.date).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 text-gray-800 font-medium text-sm">{t.description}</td>
                                        <td className="px-6 py-4 text-orange-600 text-xs font-semibold uppercase">{t.channel || '-'}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-xs font-medium ${t.type === 'income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                {t.type === 'income' ? 'Entrada' : 'Saída'}
                                            </span>
                                        </td>
                                        <td className={`px-6 py-4 text-right font-bold text-sm ${t.type === 'income' ? 'text-green-600' : 'text-red-500'}`}>
                                            {t.type === 'income' ? '+' : '-'} R$ {t.amount.toFixed(2)}
                                        </td>
                                    </tr>
                                ))}
                                {transactions.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-8 text-center text-gray-500">Nenhuma transação encontrada no período.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Finances;
