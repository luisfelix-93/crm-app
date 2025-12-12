export enum Marketplace {
  IFOOD = 'iFood',
  UBER_EATS = 'Uber Eats',
  NINETY_NINE = '99 Food',
  DIRECT = 'Venda Direta'
}

export interface DailySales {
  date: string;
  [Marketplace.IFOOD]: number;
  [Marketplace.UBER_EATS]: number;
  [Marketplace.NINETY_NINE]: number;
  [Marketplace.DIRECT]: number;
  total: number;
}

export interface KPI {
  label: string;
  value: string;
  change: number; // percentage
  trend: 'up' | 'down' | 'neutral';
  icon: string;
}

export interface Order {
  id: string;
  customerName: string;
  marketplace: Marketplace;
  amount: number;
  status: 'Entregue' | 'Preparando' | 'Cancelado';
  date: string;
  items: string[];
}

export interface AIAnalysisResult {
  summary: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}
