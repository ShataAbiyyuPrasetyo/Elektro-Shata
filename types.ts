export enum InventoryStatus {
  IN_STOCK = 'IN_STOCK',
  SOLD = 'SOLD',
  WARRANTY_CLAIM = 'WARRANTY_CLAIM',
  TRANSIT = 'TRANSIT'
}

export interface SerializedItem {
  serial_number: string;
  product_name: string;
  cost: number;
  price: number;
  location: string;
  status: InventoryStatus;
  warranty_end_date: string;
  purchase_date?: string;
}

export interface COANode {
  id: string;
  code: string;
  name: string;
  type: 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE';
  balance: number;
  children?: COANode[];
}

export interface GLTransaction {
  id: string;
  date: string;
  description: string;
  debit_account: string;
  credit_account: string;
  amount: number;
  reference_sn?: string;
}

export interface WorkflowRequest {
  id: string;
  type: 'AP_APPROVAL';
  vendor: string;
  amount: number;
  risk_score: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'ESCALATED';
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  INVENTORY = 'INVENTORY',
  ACCOUNTING = 'ACCOUNTING',
  WORKFLOW = 'WORKFLOW'
}