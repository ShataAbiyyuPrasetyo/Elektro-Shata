import { COANode, InventoryStatus, SerializedItem, WorkflowRequest } from "./types";
import React from 'react';

export const MOCK_INVENTORY: SerializedItem[] = [
  {
    serial_number: "SN-GAMELAP-9901",
    product_name: "Pro Gaming Laptop Z",
    cost: 15000000,
    price: 25000000,
    location: "Warehouse A, Bin 12",
    status: InventoryStatus.IN_STOCK,
    warranty_end_date: "2026-09-10"
  },
  {
    serial_number: "SN-PHONE-ULTRA-X",
    product_name: "UltraPhone X Titanium",
    cost: 12000000,
    price: 18500000,
    location: "Retail Store X, Display",
    status: InventoryStatus.IN_STOCK,
    warranty_end_date: "2025-11-05"
  },
  {
    serial_number: "SN-TAB-PRO-11",
    product_name: "Tablet Pro 11",
    cost: 8000000,
    price: 12000000,
    location: "Sold - Customer 442",
    status: InventoryStatus.SOLD,
    warranty_end_date: "2025-01-20"
  },
  {
    serial_number: "SN-GAMELAP-8822",
    product_name: "Pro Gaming Laptop Z",
    cost: 15000000,
    price: 25000000,
    location: "Service Center",
    status: InventoryStatus.WARRANTY_CLAIM,
    warranty_end_date: "2026-08-15"
  }
];

export const MOCK_COA: COANode[] = [
  {
    id: "1", code: "10000", name: "Assets", type: "ASSET", balance: 1500000000, children: [
      {
        id: "1-1", code: "11000", name: "Current Assets", type: "ASSET", balance: 850000000, children: [
          { id: "1-1-1", code: "11300", name: "Inventory - Electronics", type: "ASSET", balance: 450000000 },
          { id: "1-1-2", code: "11310", name: "Inv - Serialized Items", type: "ASSET", balance: 200000000 },
          { id: "1-1-3", code: "13000", name: "Cash & Bank", type: "ASSET", balance: 200000000 },
        ]
      }
    ]
  },
  {
    id: "4", code: "40000", name: "Revenue", type: "REVENUE", balance: 500000000, children: [
      { id: "4-1", code: "41000", name: "Product Sales", type: "REVENUE", balance: 450000000 },
      { id: "4-2", code: "41500", name: "Warranty Service (Deferred)", type: "REVENUE", balance: 50000000 }
    ]
  },
  {
    id: "5", code: "50000", name: "Cost of Goods Sold", type: "EXPENSE", balance: 300000000, children: [
      { id: "5-1", code: "51000", name: "COGS - Electronics", type: "EXPENSE", balance: 300000000 }
    ]
  }
];

export const MOCK_WORKFLOWS: WorkflowRequest[] = [
  {
    id: "REQ-2024-001",
    type: "AP_APPROVAL",
    vendor: "Global Chips Supply Ltd",
    amount: 55000000,
    risk_score: 0.15,
    status: "PENDING"
  },
  {
    id: "REQ-2024-002",
    type: "AP_APPROVAL",
    vendor: "Unknown Logistics Co",
    amount: 28000000,
    risk_score: 0.92, // High anomaly
    status: "ESCALATED"
  }
];

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
};