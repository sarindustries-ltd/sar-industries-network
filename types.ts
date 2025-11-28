export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  TENANT_ADMIN = 'TENANT_ADMIN',
  USER = 'USER',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
}

export interface Tenant {
  id: string;
  name: string;
  status: 'active' | 'suspended' | 'pending';
  plan: 'enterprise' | 'growth' | 'starter';
  usersCount: number;
  mrr: number;
  region: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  status: 'published' | 'draft' | 'archived';
  sales: number;
  lastUpdated: string;
}

export interface SystemMetric {
  name: string;
  value: number;
  unit: string;
  status: 'healthy' | 'warning' | 'critical';
  history: { time: string; value: number }[];
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  TENANTS = 'TENANTS',
  PRODUCTS = 'PRODUCTS',
  USER_MANAGEMENT = 'USER_MANAGEMENT',
  INFRASTRUCTURE = 'INFRASTRUCTURE',
  AI_COPILOT = 'AI_COPILOT',
}