import React, { useState } from 'react';
import { LayoutDashboard, Package, FileText, Settings, Bell, User, Layers } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import Accounting from './components/Accounting';
import Workflow from './components/Workflow';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);

  const renderView = () => {
    switch(currentView) {
      case ViewState.DASHBOARD: return <Dashboard />;
      case ViewState.INVENTORY: return <Inventory />;
      case ViewState.ACCOUNTING: return <Accounting />;
      case ViewState.WORKFLOW: return <Workflow />;
      default: return <Dashboard />;
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState, icon: any, label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`w-full flex items-center gap-4 px-6 py-4 text-sm font-medium transition-all duration-300 border-l-4 ${
        currentView === view 
          ? 'bg-gradient-to-r from-luxury-gold/20 to-transparent border-luxury-gold text-white' 
          : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/5'
      }`}
    >
      <Icon size={20} className={currentView === view ? 'text-luxury-gold' : ''} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-[#050505] text-gray-200 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-luxury-charcoal border-r border-luxury-border flex flex-col z-20 shadow-2xl">
        <div className="p-8">
            <h1 className="font-serif text-2xl font-bold text-white tracking-wide">
                ELECTRA<span className="text-luxury-gold">FLOW</span>
            </h1>
            <p className="text-xs text-gray-500 mt-1 tracking-widest uppercase">Enterprise ERP</p>
        </div>

        <nav className="flex-1 space-y-2 py-4">
            <NavItem view={ViewState.DASHBOARD} icon={LayoutDashboard} label="Dashboard" />
            <NavItem view={ViewState.INVENTORY} icon={Package} label="Inventory" />
            <NavItem view={ViewState.ACCOUNTING} icon={FileText} label="Financials" />
            <NavItem view={ViewState.WORKFLOW} icon={Layers} label="Workflows & AI" />
        </nav>

        <div className="p-6 border-t border-luxury-border">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-luxury-gold to-yellow-600 flex items-center justify-center text-black font-bold">
                    PM
                </div>
                <div>
                    <p className="text-sm text-white font-medium">Alex Chen</p>
                    <p className="text-xs text-gray-500">Procurement Mgr</p>
                </div>
            </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#050505] relative">
         {/* Top Bar */}
        <header className="h-16 border-b border-luxury-border flex items-center justify-between px-8 bg-luxury-charcoal/50 backdrop-blur-md sticky top-0 z-10">
            <div className="flex items-center gap-4 text-gray-400 text-sm">
                <span className="px-2 py-1 bg-luxury-border rounded text-xs">V 2.5.0</span>
                <span>Production Environment</span>
            </div>
            <div className="flex items-center gap-6">
                <button className="relative text-gray-400 hover:text-white transition-colors">
                    <Bell size={20} />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <button className="text-gray-400 hover:text-white transition-colors">
                    <Settings size={20} />
                </button>
            </div>
        </header>

        {/* View Container */}
        <div className="flex-1 overflow-auto p-8 relative">
            {/* Background Texture/Gradient for Luxury feel */}
            <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-luxury-charcoal/50 to-transparent pointer-events-none"></div>
            
            <div className="relative z-10 max-w-7xl mx-auto h-full">
                {renderView()}
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;