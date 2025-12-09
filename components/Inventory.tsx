import React, { useState } from 'react';
import { MOCK_INVENTORY, formatCurrency } from '../constants';
import { Search, MapPin, Calendar, Clock, Box, ShieldCheck } from 'lucide-react';
import { SerializedItem, InventoryStatus } from '../types';

const Inventory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<SerializedItem | null>(null);

  const filteredItems = MOCK_INVENTORY.filter(item => 
    item.serial_number.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.product_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: InventoryStatus) => {
    switch (status) {
        case InventoryStatus.IN_STOCK: return 'text-green-400 bg-green-900/20 border-green-900';
        case InventoryStatus.SOLD: return 'text-blue-400 bg-blue-900/20 border-blue-900';
        case InventoryStatus.WARRANTY_CLAIM: return 'text-red-400 bg-red-900/20 border-red-900';
        default: return 'text-gray-400';
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-serif font-bold text-white">Serialized Inventory</h1>
          <p className="text-gray-500 mt-1">Traceability for high-value assets</p>
        </div>
        <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-500" size={18} />
            <input 
                type="text" 
                placeholder="Search SN or Product..." 
                className="bg-luxury-black border border-luxury-border rounded-lg pl-10 pr-4 py-2 text-white focus:border-luxury-gold outline-none w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
      </div>

      <div className="flex gap-6 flex-1 min-h-0">
        {/* List View */}
        <div className="flex-1 bg-luxury-charcoal border border-luxury-border rounded-xl overflow-hidden flex flex-col">
            <div className="p-4 bg-luxury-card border-b border-luxury-border grid grid-cols-12 gap-4 font-medium text-gray-400 text-sm">
                <div className="col-span-3">Product Name</div>
                <div className="col-span-3">Serial Number</div>
                <div className="col-span-2">Location</div>
                <div className="col-span-2 text-right">Value (Cost)</div>
                <div className="col-span-2 text-center">Status</div>
            </div>
            <div className="overflow-y-auto flex-1">
                {filteredItems.map((item) => (
                    <div 
                        key={item.serial_number}
                        onClick={() => setSelectedItem(item)}
                        className={`grid grid-cols-12 gap-4 p-4 border-b border-luxury-border hover:bg-white/5 cursor-pointer transition-colors items-center text-sm ${selectedItem?.serial_number === item.serial_number ? 'bg-luxury-gold/5 border-l-2 border-l-luxury-gold' : 'border-l-2 border-l-transparent'}`}
                    >
                        <div className="col-span-3 text-white font-medium">{item.product_name}</div>
                        <div className="col-span-3 font-mono text-luxury-goldDim">{item.serial_number}</div>
                        <div className="col-span-2 text-gray-400 truncate">{item.location}</div>
                        <div className="col-span-2 text-right text-gray-300">{formatCurrency(item.cost)}</div>
                        <div className="col-span-2 flex justify-center">
                            <span className={`px-2 py-1 rounded text-xs border ${getStatusColor(item.status)}`}>
                                {item.status.replace('_', ' ')}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Detail/Traceability View */}
        {selectedItem && (
            <div className="w-[400px] bg-luxury-charcoal border border-luxury-border rounded-xl p-6 flex flex-col gap-6 animate-slide-in-right">
                <div>
                    <h3 className="text-xl font-serif text-white">{selectedItem.product_name}</h3>
                    <p className="text-luxury-gold font-mono mt-1">{selectedItem.serial_number}</p>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 rounded bg-luxury-black flex items-center justify-center text-gray-400"><Box size={16} /></div>
                        <div>
                            <p className="text-gray-500">Current Status</p>
                            <p className="text-white">{selectedItem.status}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 rounded bg-luxury-black flex items-center justify-center text-gray-400"><MapPin size={16} /></div>
                        <div>
                            <p className="text-gray-500">Location</p>
                            <p className="text-white">{selectedItem.location}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 rounded bg-luxury-black flex items-center justify-center text-gray-400"><ShieldCheck size={16} /></div>
                        <div>
                            <p className="text-gray-500">Warranty End Date</p>
                            <p className="text-white">{selectedItem.warranty_end_date}</p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-luxury-border pt-4">
                    <h4 className="text-sm font-bold text-gray-400 mb-4 uppercase tracking-wider">Traceability Timeline</h4>
                    <div className="space-y-6 relative pl-4 border-l border-gray-800">
                        {/* Mock Timeline */}
                        <div className="relative">
                            <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-luxury-gold shadow-[0_0_10px_#FFD700]"></div>
                            <p className="text-sm text-white">Current Location Updated</p>
                            <p className="text-xs text-gray-500 flex items-center gap-1 mt-1"><Clock size={10} /> Just now</p>
                        </div>
                        <div className="relative">
                            <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-gray-700"></div>
                            <p className="text-sm text-gray-400">Quality Check Passed</p>
                            <p className="text-xs text-gray-500 flex items-center gap-1 mt-1"><Clock size={10} /> 2 days ago</p>
                        </div>
                        <div className="relative">
                            <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-gray-700"></div>
                            <p className="text-sm text-gray-400">Goods Received (PO-992)</p>
                            <p className="text-xs text-gray-500 flex items-center gap-1 mt-1"><Clock size={10} /> 5 days ago</p>
                        </div>
                    </div>
                </div>
                
                <div className="mt-auto">
                    <button className="w-full py-3 bg-luxury-gold text-black font-bold rounded-lg hover:bg-yellow-400 transition-colors shadow-lg">
                        View Full Ledger
                    </button>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default Inventory;