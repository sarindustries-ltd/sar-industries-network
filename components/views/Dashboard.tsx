import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell 
} from 'recharts';
import { TrendingUp, Users, DollarSign, Activity, ArrowUpRight, ArrowDownRight, Sparkles } from 'lucide-react';
import { analyzeBusinessMetrics } from '../../services/geminiService';

const mockData = [
  { name: 'Jan', revenue: 4000, users: 2400 },
  { name: 'Feb', revenue: 3000, users: 1398 },
  { name: 'Mar', revenue: 2000, users: 9800 },
  { name: 'Apr', revenue: 2780, users: 3908 },
  { name: 'May', revenue: 1890, users: 4800 },
  { name: 'Jun', revenue: 2390, users: 3800 },
  { name: 'Jul', revenue: 3490, users: 4300 },
];

const STAT_COLORS = {
  emerald: {
    gradient: 'from-emerald-500',
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    ring: 'ring-emerald-500/20',
  },
  blue: {
    gradient: 'from-blue-500',
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    ring: 'ring-blue-500/20',
  },
  amber: {
    gradient: 'from-amber-500',
    bg: 'bg-amber-500/10',
    text: 'text-amber-400',
    ring: 'ring-amber-500/20',
  },
  purple: {
    gradient: 'from-purple-500',
    bg: 'bg-purple-500/10',
    text: 'text-purple-400',
    ring: 'ring-purple-500/20',
  }
};

const StatCard = ({ title, value, change, icon: Icon, color, delay }: any) => {
  const styles = STAT_COLORS[color as keyof typeof STAT_COLORS] || STAT_COLORS.blue;

  return (
    <div 
      className="glass-card rounded-2xl p-6 relative overflow-hidden group animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`absolute top-0 right-0 p-24 opacity-5 bg-gradient-to-br ${styles.gradient} to-transparent rounded-full blur-3xl -mr-10 -mt-10 transition-opacity group-hover:opacity-10`}></div>
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div>
          <p className="text-gray-400 text-sm font-medium tracking-wide">{title}</p>
          <h3 className="text-3xl font-bold text-white mt-2 tracking-tight">{value}</h3>
        </div>
        <div className={`p-3 rounded-xl ${styles.bg} ${styles.text} ring-1 ${styles.ring} group-hover:scale-110 transition-transform duration-300`}>
          <Icon size={24} />
        </div>
      </div>
      
      <div className="flex items-center text-sm relative z-10">
        <div className={`flex items-center px-2 py-0.5 rounded-full ${change >= 0 ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
          {change >= 0 ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
          <span className="font-semibold">{Math.abs(change)}%</span>
        </div>
        <span className="text-gray-500 ml-2 text-xs">vs last month</span>
      </div>
    </div>
  );
};

export const Dashboard: React.FC = () => {
  const [aiAnalysis, setAiAnalysis] = React.useState<string>("");
  const [loading, setLoading] = React.useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    const result = await analyzeBusinessMetrics(JSON.stringify(mockData));
    setAiAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">SAR Network Overview</h1>
          <p className="text-gray-400 mt-1 font-medium">Build and Developed by Saiful Alam Rafi.</p>
        </div>
        <button 
          onClick={handleAnalyze}
          disabled={loading}
          className="group relative flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
          aria-label="Generate AI Report"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <Sparkles size={18} className={loading ? 'animate-spin' : 'group-hover:rotate-12 transition-transform'} />
          <span className="font-medium relative z-10">{loading ? 'Processing...' : 'Generate AI Report'}</span>
        </button>
      </div>

      {/* AI Insight Section */}
      {aiAnalysis && (
        <div className="relative group animate-fade-in">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
          <div className="relative glass-card p-6 rounded-2xl bg-gray-900/90">
            <h3 className="text-indigo-300 font-semibold mb-3 flex items-center text-lg">
              <span className="relative flex h-3 w-3 mr-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
              </span>
              Strategic AI Insight
            </h3>
            <p className="text-gray-300 text-sm whitespace-pre-line leading-relaxed font-light">{aiAnalysis}</p>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value="$54,239" change={12.5} icon={DollarSign} color="emerald" delay={100} />
        <StatCard title="Active Tenants" value="1,234" change={8.2} icon={Users} color="blue" delay={200} />
        <StatCard title="System Load" value="42%" change={-2.4} icon={Activity} color="amber" delay={300} />
        <StatCard title="Growth Rate" value="23.1%" change={4.5} icon={TrendingUp} color="purple" delay={400} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-up" style={{ animationDelay: '500ms' }}>
        <div className="glass-card rounded-2xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white">Revenue Trend</h3>
            <select className="bg-white/5 border border-white/10 text-xs text-gray-400 rounded-lg px-2 py-1 outline-none focus:border-indigo-500 transition-colors">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} opacity={0.3} />
                <XAxis 
                  dataKey="name" 
                  stroke="#9ca3af" 
                  tick={{fontSize: 12, fill: '#6b7280'}} 
                  tickLine={false} 
                  axisLine={false}
                  dy={10} 
                />
                <YAxis 
                  stroke="#9ca3af" 
                  tick={{fontSize: 12, fill: '#6b7280'}} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `$${value}`} 
                  dx={-10}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(17, 24, 39, 0.9)', 
                    borderColor: 'rgba(255,255,255,0.1)', 
                    color: '#f3f4f6',
                    borderRadius: '12px',
                    backdropFilter: 'blur(8px)',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
                  }} 
                  itemStyle={{ color: '#818cf8' }}
                  cursor={{ stroke: '#6366f1', strokeWidth: 1, strokeDasharray: '4 4' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#6366f1" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                  activeDot={{ r: 6, strokeWidth: 0, fill: '#fff' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white">User Acquisition</h3>
            <button className="text-xs text-primary-400 hover:text-primary-300 font-medium transition-colors">View Report</button>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData} barGap={0}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} opacity={0.3} />
                <XAxis 
                  dataKey="name" 
                  stroke="#9ca3af" 
                  tick={{fontSize: 12, fill: '#6b7280'}} 
                  tickLine={false} 
                  axisLine={false}
                  dy={10}
                />
                <YAxis 
                  stroke="#9ca3af" 
                  tick={{fontSize: 12, fill: '#6b7280'}} 
                  tickLine={false} 
                  axisLine={false} 
                  dx={-10}
                />
                <Tooltip 
                  cursor={{fill: '#374151', opacity: 0.1}}
                  contentStyle={{ 
                    backgroundColor: 'rgba(17, 24, 39, 0.9)', 
                    borderColor: 'rgba(255,255,255,0.1)', 
                    color: '#f3f4f6',
                    borderRadius: '12px',
                    backdropFilter: 'blur(8px)'
                  }}
                />
                <Bar dataKey="users" radius={[6, 6, 0, 0]} barSize={32}>
                  {mockData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#2dd4bf' : '#14b8a6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};