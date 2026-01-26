import React, { useState, useEffect } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import { RefreshCw, TrendingUp, TrendingDown, DollarSign, Calendar, Filter } from 'lucide-react';
import { financeService } from '../services/financeService';
import { FinancialTransaction, DashboardReport, BillingByChannel } from '../types';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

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
            // Parallel fetch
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

    return (
        <div className="p-6 space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Financeiro</h1>
                    <p className="text-gray-600">Visão geral de receitas e despesas</p>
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between group hover:shadow-md transition-shadow">
                    <div>
                        <p className="text-gray-500 text-sm font-medium mb-1">Receita Total</p>
                        {loading ? <div className="h-8 w-24 bg-gray-100 animate-pulse rounded"></div> : (
                            <h3 className="text-2xl font-bold text-gray-800">R$ {report?.totalIncome.toFixed(2)}</h3>
                        )}
                    </div>
                    <div className="p-3 bg-green-50 text-green-600 rounded-full group-hover:bg-green-100 transition-colors">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between group hover:shadow-md transition-shadow">
                    <div>
                        <p className="text-gray-500 text-sm font-medium mb-1">Despesas</p>
                        {loading ? <div className="h-8 w-24 bg-gray-100 animate-pulse rounded"></div> : (
                            <h3 className="text-2xl font-bold text-gray-800">R$ {report?.totalExpense.toFixed(2)}</h3>
                        )}
                    </div>
                    <div className="p-3 bg-red-50 text-red-600 rounded-full group-hover:bg-red-100 transition-colors">
                        <TrendingDown className="w-6 h-6" />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between group hover:shadow-md transition-shadow">
                    <div>
                        <p className="text-gray-500 text-sm font-medium mb-1">Saldo</p>
                        {loading ? <div className="h-8 w-24 bg-gray-100 animate-pulse rounded"></div> : (
                            <h3 className={`text-2xl font-bold ${report && report.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                R$ {report?.balance.toFixed(2)}
                            </h3>
                        )}
                    </div>
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-full group-hover:bg-blue-100 transition-colors">
                        <DollarSign className="w-6 h-6" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Billing by Channel Chart */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-6">Faturamento por Canal</h3>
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
                                    >
                                        {channelReport.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value: number) => [`R$ ${value.toFixed(2)}`, 'Faturamento']} />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* Placeholder for future chart or data */}
                <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-xl shadow-sm border border-transparent text-white flex flex-col justify-center">
                    <h3 className="font-bold text-2xl mb-2">Relatórios Avançados</h3>
                    <p className="text-blue-100 mb-6">Obtenha insights detalhados sobre o desempenho do seu negócio com nossos relatórios premium.</p>
                    <button className="self-start px-4 py-2 bg-white text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors shadow-sm">
                        Em breve
                    </button>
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
