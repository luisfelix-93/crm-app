import React, { useState, useEffect } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, PieChart, Pie, Cell
} from 'recharts';
import { RefreshCw, TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, Zap } from 'lucide-react';
import { MOCK_DAILY_SALES, MOCK_KPIS, MOCK_ORDERS } from '../constants';
import { generateSalesAnalysis } from '../services/geminiService';
import { AIAnalysisResult, Marketplace, OrderStatus, Order } from '../types';

// Colors for charts
const COLORS = {
  [Marketplace.IFOOD]: '#EA1D2C',
  [Marketplace.UBER_EATS]: '#06C167',
  [Marketplace.NINETY_NINE]: '#F7B731',
  [Marketplace.DIRECT]: '#3B82F6',
};

const Dashboard: React.FC = () => {
  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);

  const pieData = [
    { name: Marketplace.IFOOD, value: MOCK_DAILY_SALES.reduce((acc, curr) => acc + curr[Marketplace.IFOOD], 0) },
    { name: Marketplace.UBER_EATS, value: MOCK_DAILY_SALES.reduce((acc, curr) => acc + curr[Marketplace.UBER_EATS], 0) },
    { name: Marketplace.NINETY_NINE, value: MOCK_DAILY_SALES.reduce((acc, curr) => acc + curr[Marketplace.NINETY_NINE], 0) },
    { name: Marketplace.DIRECT, value: MOCK_DAILY_SALES.reduce((acc, curr) => acc + curr[Marketplace.DIRECT], 0) },
  ];

  const handleGenerateInsight = async () => {
    setLoadingAnalysis(true);
    try {
      const result = await generateSalesAnalysis(MOCK_DAILY_SALES, "30 dias");
      setAnalysis(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingAnalysis(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_KPIS.map((kpi, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500">{kpi.label}</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{kpi.value}</h3>
              </div>
              <div className={`p-2 rounded-lg ${kpi.trend === 'up' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {kpi.icon === 'DollarSign' && <DollarSign className="w-5 h-5" />}
                {kpi.icon === 'ShoppingBag' && <ShoppingBag className="w-5 h-5" />}
                {kpi.icon === 'TrendingUp' && <TrendingUp className="w-5 h-5" />}
                {kpi.icon === 'Users' && <Users className="w-5 h-5" />}
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              {kpi.trend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
              )}
              <span className={`font-medium ${kpi.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                {Math.abs(kpi.change)}%
              </span>
              <span className="text-gray-400 ml-1">vs. mês anterior</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-800">Evolução de Vendas</h2>
            <select className="text-sm border-gray-200 border rounded-md px-3 py-1 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Últimos 30 dias</option>
              <option>Últimos 7 dias</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_DAILY_SALES} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EA1D2C" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#EA1D2C" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" tickFormatter={(value) => `R$${value / 1000}k`} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`R$ ${value.toFixed(2)}`, 'Vendas']}
                />
                <Area type="monotone" dataKey="total" stroke="#EA1D2C" strokeWidth={2} fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sales by Channel */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
          <h2 className="text-lg font-bold text-gray-800 mb-6">Market Share</h2>
          <div className="flex-1 flex justify-center items-center relative">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[entry.name as Marketplace] || '#ccc'} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => `R$ ${value.toFixed(2)}`} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
              <span className="text-xs text-gray-500">Total</span>
              <span className="text-xl font-bold text-gray-800">100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights Section */}
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-blue-100 rounded-xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Zap className="w-32 h-32 text-blue-600" />
        </div>

        <div className="flex justify-between items-center mb-4 relative z-10">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Gemini Business Intelligence</h2>
              <p className="text-sm text-gray-600">Análise estratégica baseada nos seus dados de vendas</p>
            </div>
          </div>
          <button
            onClick={handleGenerateInsight}
            disabled={loadingAnalysis}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 text-sm font-medium shadow-sm"
          >
            {loadingAnalysis ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Analisando...
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Gerar Análise
              </>
            )}
          </button>
        </div>

        {analysis && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 mt-6 animate-fade-in-up">
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-blue-100">
              <h3 className="text-green-700 font-bold mb-2 flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Pontos Fortes
              </h3>
              <ul className="space-y-2">
                {analysis.strengths.map((item, i) => (
                  <li key={i} className="text-sm text-gray-700 pl-4 border-l-2 border-green-200">{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-blue-100">
              <h3 className="text-red-700 font-bold mb-2 flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                Atenção Necessária
              </h3>
              <ul className="space-y-2">
                {analysis.weaknesses.map((item, i) => (
                  <li key={i} className="text-sm text-gray-700 pl-4 border-l-2 border-red-200">{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-blue-100">
              <h3 className="text-blue-700 font-bold mb-2 flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                Recomendações
              </h3>
              <ul className="space-y-2">
                {analysis.recommendations.map((item, i) => (
                  <li key={i} className="text-sm text-gray-700 pl-4 border-l-2 border-blue-200">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {!analysis && !loadingAnalysis && (
          <div className="text-center py-8 text-gray-500 text-sm relative z-10">
            Clique em "Gerar Análise" para receber insights personalizados sobre sua performance.
          </div>
        )}
      </div>

      {/* Recent Orders Preview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">Pedidos Recentes</h2>
          <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">Ver todos</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-gray-900 font-semibold">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Cliente</th>
                <th className="px-6 py-4">Canal</th>
                <th className="px-6 py-4">Valor</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Itens</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {MOCK_ORDERS.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                  <td className="px-6 py-4">{order.customerName}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                      ${order.marketplace === Marketplace.IFOOD ? 'bg-red-100 text-red-800' :
                        order.marketplace === Marketplace.UBER_EATS ? 'bg-green-100 text-green-800' :
                          order.marketplace === Marketplace.NINETY_NINE ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'}`}>
                      {order.marketplace}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium">R$ {order.amount.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center
                      ${order.status === OrderStatus.COMPLETED ? 'text-green-600' :
                        order.status === OrderStatus.CANCELLED ? 'text-red-600' : 'text-orange-600'}`}>
                      <span className={`w-2 h-2 rounded-full mr-2 
                        ${order.status === OrderStatus.COMPLETED ? 'bg-green-600' :
                          order.status === OrderStatus.CANCELLED ? 'bg-red-600' : 'bg-orange-600'}`}></span>
                      {order.status === OrderStatus.COMPLETED ? 'Entregue' :
                        order.status === OrderStatus.CANCELLED ? 'Cancelado' :
                          order.status === OrderStatus.PREPARING ? 'Preparando' : 'Outro'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-400 truncate max-w-xs" title={order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}>
                    {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
