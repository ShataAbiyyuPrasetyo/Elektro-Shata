import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { DollarSign, AlertTriangle, ShieldAlert, TrendingUp, Activity } from 'lucide-react';
import { formatCurrency } from '../constants';

const salesData = [
  { name: 'Mon', sales: 40000000, cogs: 24000000 },
  { name: 'Tue', sales: 30000000, cogs: 18000000 },
  { name: 'Wed', sales: 55000000, cogs: 33000000 },
  { name: 'Thu', sales: 48000000, cogs: 28000000 },
  { name: 'Fri', sales: 85000000, cogs: 51000000 },
  { name: 'Sat', sales: 120000000, cogs: 72000000 },
  { name: 'Sun', sales: 95000000, cogs: 57000000 },
];

const riskData = [
  { category: 'Stock Out', score: 85 },
  { category: 'Overstock', score: 45 },
  { category: 'Warranty', score: 65 },
  { category: 'Fraud', score: 20 },
];

const KPICard = ({ title, value, subtitle, icon: Icon, isAlert = false }: any) => (
  <div className={`p-6 rounded-xl border transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,215,0,0.1)] ${isAlert ? 'bg-red-900/10 border-red-800' : 'bg-luxury-charcoal border-luxury-border'}`}>
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">{title}</p>
        <h3 className={`mt-2 text-2xl font-serif font-bold ${isAlert ? 'text-red-400' : 'text-white'}`}>{value}</h3>
      </div>
      <div className={`p-3 rounded-lg ${isAlert ? 'bg-red-900/20 text-red-500' : 'bg-luxury-black text-luxury-gold'}`}>
        <Icon size={24} />
      </div>
    </div>
    <p className="mt-4 text-xs text-gray-500">{subtitle}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-serif font-bold text-white">Executive Dashboard</h1>
          <p className="text-gray-500 mt-1">Real-time overview of ElectraFlow operations</p>
        </div>
        <div className="flex gap-2">
            <span className="px-3 py-1 rounded-full bg-green-900/20 text-green-400 text-xs border border-green-800 flex items-center gap-2">
                <Activity size={12} /> System Healthy
            </span>
            <span className="px-3 py-1 rounded-full bg-luxury-gold/10 text-luxury-gold text-xs border border-luxury-gold/20 flex items-center gap-2">
                AI Models Active
            </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="Real-Time Cash" 
          value={formatCurrency(1250000000)} 
          subtitle="+12% from last week" 
          icon={DollarSign} 
        />
        <KPICard 
          title="Stock Out Risk" 
          value="High (85/100)" 
          subtitle="Predicted for Gaming Laptops" 
          icon={AlertTriangle}
          isAlert={true} 
        />
        <KPICard 
          title="Active Warranties" 
          value="1,240" 
          subtitle="3 New Claims Today" 
          icon={ShieldAlert} 
        />
        <KPICard 
          title="Avg Margin" 
          value="32.5%" 
          subtitle="Target: 30.0%" 
          icon={TrendingUp} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-luxury-charcoal border border-luxury-border rounded-xl p-6">
          <h3 className="text-lg font-serif text-white mb-6">Revenue vs COGS (Real-time)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FFD700" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FFD700" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCogs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#666" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#666" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" tickFormatter={(val) => `${val / 1000000}M`} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#121212', borderColor: '#333', color: '#fff' }}
                    formatter={(value: number) => formatCurrency(value)}
                />
                <Area type="monotone" dataKey="sales" stroke="#FFD700" fillOpacity={1} fill="url(#colorSales)" />
                <Area type="monotone" dataKey="cogs" stroke="#666" fillOpacity={1} fill="url(#colorCogs)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Predictive AI Widget */}
        <div className="bg-luxury-charcoal border border-luxury-border rounded-xl p-6">
          <h3 className="text-lg font-serif text-white mb-2">Predictive Risk Analysis</h3>
          <p className="text-xs text-gray-500 mb-6">AI-driven anomaly detection & forecasting</p>
          <div className="h-[250px]">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={riskData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} stroke="#666" />
                    <YAxis dataKey="category" type="category" stroke="#999" width={80} />
                    <Tooltip cursor={{fill: '#333'}} contentStyle={{ backgroundColor: '#000', borderColor: '#FFD700' }} />
                    <Bar dataKey="score" fill="#FFD700" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
             </ResponsiveContainer>
          </div>
          <div className="mt-4 pt-4 border-t border-luxury-border">
            <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Next Audit Recommendation:</span>
                <span className="text-luxury-gold font-bold">Warehouse A</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;