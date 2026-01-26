import { DailySales, Marketplace, Order, KPI, OrderStatus } from './types';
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
  {
    id: '#ORD-001',
    customerName: 'João Silva',
    marketplace: Marketplace.IFOOD,
    platform: Marketplace.IFOOD,
    amount: 89.90,
    status: OrderStatus.COMPLETED,
    date: 'Hoje, 19:30',
    items: [
      { name: 'Burger Artesanal', quantity: 2, price: 35.00 },
      { name: 'Batata Frita G', quantity: 1, price: 19.90 }
    ]
  },
  {
    id: '#ORD-002',
    customerName: 'Maria Oliveira',
    marketplace: Marketplace.UBER_EATS,
    platform: Marketplace.UBER_EATS,
    amount: 45.50,
    status: OrderStatus.PREPARING,
    date: 'Hoje, 20:15',
    items: [
      { name: 'Pizza Média', quantity: 1, price: 45.50 }
    ]
  },
  {
    id: '#ORD-003',
    customerName: 'Carlos Souza',
    marketplace: Marketplace.NINETY_NINE,
    platform: Marketplace.NINETY_NINE,
    amount: 32.00,
    status: OrderStatus.COMPLETED,
    date: 'Hoje, 18:45',
    items: [
      { name: 'Açaí 500ml', quantity: 1, price: 32.00 }
    ]
  },
  {
    id: '#ORD-004',
    customerName: 'Ana Pereira',
    marketplace: Marketplace.IFOOD,
    platform: Marketplace.IFOOD,
    amount: 120.00,
    status: OrderStatus.CANCELLED,
    date: 'Ontem, 21:00',
    items: [
      { name: 'Combina Família Sushi', quantity: 1, price: 120.00 }
    ]
  },
  {
    id: '#ORD-005',
    customerName: 'Roberto Lima',
    marketplace: Marketplace.DIRECT,
    platform: Marketplace.DIRECT,
    amount: 55.00,
    status: OrderStatus.COMPLETED,
    date: 'Ontem, 20:10',
    items: [
      { name: 'Yakisoba Misto', quantity: 1, price: 55.00 }
    ]
  },
];

export const MOCK_KPIS: KPI[] = [
  { label: 'Vendas Totais (Mês)', value: 'R$ 45.230,00', change: 12.5, trend: 'up', icon: 'DollarSign' },
  { label: 'Pedidos Realizados', value: '1.240', change: 8.2, trend: 'up', icon: 'ShoppingBag' },
  { label: 'Ticket Médio', value: 'R$ 36,47', change: -2.1, trend: 'down', icon: 'TrendingUp' },
  { label: 'Novos Clientes', value: '185', change: 5.4, trend: 'up', icon: 'Users' },
];
