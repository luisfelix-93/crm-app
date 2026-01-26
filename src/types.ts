export enum Marketplace {
  IFOOD = 'iFood',
  UBER_EATS = 'Uber Eats',
  NINETY_NINE = '99 Food',
  DIRECT = 'Venda Direta'
}

export enum OrderStatus {
  NEW = 0,
  PREPARING = 1,
  READY = 2,
  DELIVERY = 3,
  COMPLETED = 4,
  CANCELLED = 5
}

export interface Message {
  id: string; // Changed to string to support GUIds if needed
  text: string;
  sender: 'me' | 'other';
  time: string;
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

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id?: string; // Optional for creation
  customerName: string;
  platform: string; // Changed from Marketplace to string to match doc example 'iFood'
  items: OrderItem[];
  amount?: number; // Optional as it might be calculated
  status?: number; // Changed to number enum: 0 (New), 1 (Preparing), 2 (Ready), 3 (Delivery), 4 (Completed), 5 (Cancelled)
  date?: string;
  marketplace?: Marketplace; // Keeping for backward compatibility if needed, but 'platform' seems to be the one in docs
}

export interface Customer {
  id: string;
  name: string;
  avatarUrl?: string; // Optional as not always present
  source: string;
  lastMessage: string;
  time: string;
  unreadMessagesCount: number;
  status: 'online' | 'offline';
}

export interface IntegrationConfig {
  merchantId?: string;
  clientId?: string;
  clientSecret?: string;
  username?: string;
  password?: string;
}

export interface SaveIntegrationRequest {
  pProvider: string;
  pConfigurationJson: IntegrationConfig;
}

export interface AIAnalysisResult {
  summary: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginData {
  pEmail: string;
  pPassword: string;
}

export interface RegisterData {
  pName: string;
  pEmail: string;
  pPassword: string;
  pRole: 'admin' | 'user';
}

export interface MenuItem {
  id?: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  isAvailable: boolean;
  createdAt?: string;
}

export interface Product {
  id: string;
  name: string;
  currentStock: number;
  costPrice: number;
  unit: string;
}

export interface StockAdjustmentRequest {
  productId: string;
  quantity: number;
  reason: string;
}

export interface FinancialTransaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  channel?: string;
}

export interface DashboardReport {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export interface BillingByChannel {
  channel: string;
  totalAmount: number;
  transactionCount: number;
}
