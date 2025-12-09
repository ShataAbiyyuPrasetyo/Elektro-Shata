import React, { useState } from 'react';
import { MOCK_COA, formatCurrency } from '../constants';
import { COANode, GLTransaction } from '../types';
import { FileText, PlusCircle, ArrowRightLeft } from 'lucide-react';

const Accounting: React.FC = () => {
  const [transactions, setTransactions] = useState<GLTransaction[]>([]);
  const [activeTab, setActiveTab] = useState<'COA' | 'GL'>('COA');

  // Logic from Prompt: Post COGS immediately upon delivery
  const simulateSalesPosting = () => {
    const saleAmount = 25000000;
    const cogsAmount = 15000000;
    const sn = `SN-SIM-${Math.floor(Math.random() * 1000)}`;
    const date = new Date().toISOString().split('T')[0];
    const id = Math.random().toString(36).substr(2, 9);

    const newEntries: GLTransaction[] = [
      // 1. Revenue Recognition
      {
        id: `${id}-1`, date, description: `Sales Revenue - ${sn}`, 
        debit_account: '12000 (AR)', credit_account: '41000 (Revenue)', 
        amount: saleAmount, reference_sn: sn
      },
      // 2. Automated COGS Posting (The Prompt's requirement)
      {
        id: `${id}-2`, date, description: `COGS Recognition - ${sn}`, 
        debit_account: '51000 (COGS)', credit_account: '11310 (Inv-Serialized)', 
        amount: cogsAmount, reference_sn: sn
      }
    ];

    setTransactions(prev => [...newEntries, ...prev]);
    setActiveTab('GL');
  };

  const renderCOANode = (node: COANode, level: number = 0) => (
    <div key={node.id}>
      <div className={`flex justify-between py-3 px-4 border-b border-luxury-border hover:bg-white/5 transition-colors ${level === 0 ? 'bg-luxury-black font-bold text-luxury-gold' : 'text-gray-300'}`} style={{ paddingLeft: `${level * 20 + 16}px` }}>
        <div className="flex gap-4">
          <span className="font-mono text-gray-500 w-16">{node.code}</span>
          <span>{node.name}</span>
        </div>
        <div className="font-mono">
          {formatCurrency(node.balance)}
        </div>
      </div>
      {node.children?.map(child => renderCOANode(child, level + 1))}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-serif font-bold text-white">Financial Microservice</h1>
          <p className="text-gray-500 mt-1">General Ledger & Chart of Accounts</p>
        </div>
        <button 
          onClick={simulateSalesPosting}
          className="flex items-center gap-2 bg-luxury-gold text-black px-4 py-2 rounded-lg font-bold hover:bg-yellow-400 transition-colors shadow-[0_0_15px_rgba(255,215,0,0.3)]"
        >
          <PlusCircle size={18} />
          Simulate Sales Event
        </button>
      </div>

      <div className="flex gap-4 border-b border-luxury-border mb-6">
        <button 
            onClick={() => setActiveTab('COA')}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'COA' ? 'border-luxury-gold text-luxury-gold' : 'border-transparent text-gray-500 hover:text-white'}`}
        >
            Chart of Accounts
        </button>
        <button 
            onClick={() => setActiveTab('GL')}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'GL' ? 'border-luxury-gold text-luxury-gold' : 'border-transparent text-gray-500 hover:text-white'}`}
        >
            General Ledger (Live)
        </button>
      </div>

      {activeTab === 'COA' ? (
        <div className="bg-luxury-charcoal border border-luxury-border rounded-xl overflow-hidden">
            {MOCK_COA.map(node => renderCOANode(node))}
        </div>
      ) : (
        <div className="bg-luxury-charcoal border border-luxury-border rounded-xl overflow-hidden min-h-[400px]">
            {transactions.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-[400px] text-gray-500">
                    <ArrowRightLeft size={48} className="mb-4 opacity-20" />
                    <p>No real-time transactions generated in this session.</p>
                    <p className="text-sm">Click "Simulate Sales Event" to trigger the Microservice logic.</p>
                </div>
            ) : (
                <div className="w-full">
                    <div className="grid grid-cols-12 gap-4 p-4 bg-luxury-black text-gray-500 text-sm font-medium border-b border-luxury-border">
                        <div className="col-span-2">Date</div>
                        <div className="col-span-4">Description</div>
                        <div className="col-span-2">Debit Acct</div>
                        <div className="col-span-2">Credit Acct</div>
                        <div className="col-span-2 text-right">Amount</div>
                    </div>
                    {transactions.map(tx => (
                        <div key={tx.id} className="grid grid-cols-12 gap-4 p-4 border-b border-luxury-border text-sm hover:bg-white/5 animate-fade-in">
                             <div className="col-span-2 text-gray-400">{tx.date}</div>
                             <div className="col-span-4 text-white">
                                {tx.description}
                                {tx.reference_sn && <span className="block text-xs text-luxury-goldDim font-mono mt-1">Ref: {tx.reference_sn}</span>}
                             </div>
                             <div className="col-span-2 text-gray-400">{tx.debit_account}</div>
                             <div className="col-span-2 text-gray-400">{tx.credit_account}</div>
                             <div className="col-span-2 text-right text-luxury-gold font-mono">{formatCurrency(tx.amount)}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
      )}
    </div>
  );
};

export default Accounting;