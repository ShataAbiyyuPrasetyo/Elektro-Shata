import React from 'react';
import { MOCK_WORKFLOWS, formatCurrency } from '../constants';
import { AlertCircle, CheckCircle, XCircle, Bot } from 'lucide-react';

const Workflow: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-white">Workflow Automation</h1>
        <p className="text-gray-500 mt-1">RBAC & AI-driven Anomalies</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* RBAC Rules Visualizer */}
        <div className="bg-luxury-charcoal border border-luxury-border rounded-xl p-6">
            <h3 className="text-lg font-serif text-white mb-4 border-b border-luxury-border pb-2">Active RBAC Policy: Procurement_Manager</h3>
            <div className="space-y-4 font-mono text-sm">
                <div className="p-3 bg-luxury-black rounded border border-gray-800">
                    <p className="text-blue-400 mb-1">Service: Inventory_Service</p>
                    <p className="text-gray-400">Access: READ, UPDATE (Master Data)</p>
                </div>
                <div className="p-3 bg-luxury-black rounded border border-gray-800">
                    <p className="text-blue-400 mb-1">Service: Procurement_Service</p>
                    <p className="text-gray-400">Access: ALL</p>
                    <p className="text-red-400 mt-1 text-xs">Constraint: PO_Value &lt; 50,000,000 IDR</p>
                </div>
            </div>
        </div>

        {/* AI Workflow Logic */}
        <div className="bg-luxury-charcoal border border-luxury-border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4 border-b border-luxury-border pb-2">
                <h3 className="text-lg font-serif text-white">AP Approval Automation</h3>
                <Bot size={20} className="text-luxury-gold" />
            </div>
            <div className="text-sm text-gray-400 space-y-2 mb-4">
                <p>Monitoring event stream for <span className="text-white">Bill_Created</span>.</p>
                <p>Predictive Model <span className="text-luxury-gold">v2.1</span> active.</p>
            </div>
            
            <h4 className="text-white font-bold mb-3">Pending Requests</h4>
            <div className="space-y-3">
                {MOCK_WORKFLOWS.map(req => (
                    <div key={req.id} className={`p-4 rounded border ${req.risk_score > 0.8 ? 'border-red-900 bg-red-900/10' : 'border-gray-800 bg-luxury-black'}`}>
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-white font-bold">{req.vendor}</span>
                            <span className="font-mono text-luxury-gold">{formatCurrency(req.amount)}</span>
                        </div>
                        <div className="flex items-center gap-4 text-xs">
                             <span className={`px-2 py-0.5 rounded ${req.status === 'ESCALATED' ? 'bg-red-500 text-black font-bold' : 'bg-gray-700 text-gray-300'}`}>
                                {req.status}
                             </span>
                             <div className="flex items-center gap-1">
                                <span className="text-gray-500">Anomaly Score:</span>
                                <span className={`${req.risk_score > 0.8 ? 'text-red-500 font-bold' : 'text-green-500'}`}>{req.risk_score * 100}%</span>
                             </div>
                        </div>
                        {req.risk_score > 0.8 && (
                            <div className="mt-3 text-xs text-red-400 flex items-center gap-2">
                                <AlertCircle size={12} />
                                <span>Flagged by AI: Amount exceeds historical variance for this vendor.</span>
                            </div>
                        )}
                        <div className="mt-3 flex gap-2">
                            <button className="flex-1 py-1 bg-green-900/30 text-green-400 border border-green-900 rounded hover:bg-green-900/50 flex justify-center items-center gap-2">
                                <CheckCircle size={14} /> Approve
                            </button>
                            <button className="flex-1 py-1 bg-red-900/30 text-red-400 border border-red-900 rounded hover:bg-red-900/50 flex justify-center items-center gap-2">
                                <XCircle size={14} /> Reject
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Workflow;