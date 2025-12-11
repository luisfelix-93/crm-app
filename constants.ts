import { DailySales, Marketplace, Order, KPI } from './types';
import { ShoppingBag, DollarSign, Users, TrendingUp } from 'lucide-react';

export const MOCK_DAILY_SALES: DailySales[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  const dateStr = date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  
  // Simulate some realistic patterns (higher on weekends)
  const isWeekend = date.getDay() === 0 || date.getDay() === 6;
  const multiplier = isWeekend ? 1.5 : 1.0;

  const ifood = Math.floor((Math.random() * 500 + 800) * multiplier);
  const uber = Math.floor((Math.random() * 300 + 400) * multiplier);
  const ninetynine = Math.floor((Math.random() * 150 + 200) * multiplier);
  const direct = Math.floor((Math.random() * 100 + 100) * multiplier);

  return {
    date: dateStr,
    [Marketplace.IFOOD]: ifood,
    [Marketplace.UBER_EATS]: uber,
    [Marketplace.NINETY_NINE]: ninetynine,
    [Marketplace.DIRECT]: direct,
    total: ifood + uber + ninetynine + direct
  };
});

export const MOCK_ORDERS: Order[] = [
  { id: '#ORD-001', customerName: 'João Silva', marketplace: Marketplace.IFOOD, amount: 89.90, status: 'Entregue', date: 'Hoje, 19:30', items: ['2x Burger Artesanal', '1x Batata Frita G'] },
  { id: '#ORD-002', customerName: 'Maria Oliveira', marketplace: Marketplace.UBER_EATS, amount: 45.50, status: 'Preparando', date: 'Hoje, 20:15', items: ['1x Pizza Média'] },
  { id: '#ORD-003', customerName: 'Carlos Souza', marketplace: Marketplace.NINETY_NINE, amount: 32.00, status: 'Entregue', date: 'Hoje, 18:45', items: ['1x Açaí 500ml'] },
  { id: '#ORD-004', customerName: 'Ana Pereira', marketplace: Marketplace.IFOOD, amount: 120.00, status: 'Cancelado', date: 'Ontem, 21:00', items: ['Combina Família Sushi'] },
  { id: '#ORD-005', customerName: 'Roberto Lima', marketplace: Marketplace.DIRECT, amount: 55.00, status: 'Entregue', date: 'Ontem, 20:10', items: ['1x Yakisoba Misto'] },
];

export const MOCK_KPIS: KPI[] = [
  { label: 'Vendas Totais (Mês)', value: 'R$ 45.230,00', change: 12.5, trend: 'up', icon: 'DollarSign' },
  { label: 'Pedidos Realizados', value: '1.240', change: 8.2, trend: 'up', icon: 'ShoppingBag' },
  { label: 'Ticket Médio', value: 'R$ 36,47', change: -2.1, trend: 'down', icon: 'TrendingUp' },
  { label: 'Novos Clientes', value: '185', change: 5.4, trend: 'up', icon: 'Users' },
];
