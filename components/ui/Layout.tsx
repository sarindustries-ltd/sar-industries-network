import React, { useState } from 'react';
import { ViewState, User } from '../../types';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  Server, 
  Bot, 
  Bell, 
  Search, 
  Menu,
  LogOut,
  ChevronRight,
  Settings,
  ShieldCheck,
  Check,
  AlertTriangle,
  Info,
  UserCog
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  currentUser: User;
}

const NavItem = ({ 
  icon: Icon, 
  label, 
  isActive, 
  onClick 
}: { 
  icon: React.ElementType, 
  label: string, 
  isActive: boolean, 
  onClick: () => void 
}) => (
  <button
    onClick={onClick}
    className={`group relative w-full flex items-center px-4 py-3 rounded-xl transition-all duration-300 ease-out ${
      isActive 
        ? 'bg-primary-600/10 text-primary-400' 
        : 'text-gray-400 hover:text-gray-100 hover:bg-gray-800/50'
    }`}
  >
    {isActive && (
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary-500 rounded-r-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
    )}
    <Icon size={20} className={`mr-3 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`} />
    <span className={`font-medium text-sm tracking-wide ${isActive ? 'text-primary-100' : ''}`}>{label}</span>
    {isActive && <ChevronRight size={14} className="ml-auto opacity-50" />}
  </button>
);

const NotificationDropdown = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;
  
  const notifications = [
    { id: 1, type: 'warning', title: 'High CPU Usage', msg: 'Server instance US-East-1 is running at 92%.', time: '2m ago' },
    { id: 2, type: 'success', title: 'Backup Completed', msg: 'Daily database snapshot verified successfully.', time: '15m ago' },
    { id: 3, type: 'info', title: 'New Tenant', msg: 'Cyberdyne Systems finished onboarding.', time: '1h ago' },
  ];

  return (
    <div className="absolute right-0 top-full mt-4 w-80 glass-panel border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-fade-in origin-top-right">
      <div className="p-4 border-b border-white/5 flex justify-between items-center bg-gray-900/50">
        <h4 className="font-semibold text-white text-sm">Notifications</h4>
        <button onClick={onClose} className="text-xs text-primary-400 hover:text-primary-300">Mark all read</button>
      </div>
      <div className="max-h-64 overflow-y-auto">
        {notifications.map(n => (
          <div key={n.id} className="p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group">
            <div className="flex items-start gap-3">
              <div className={`p-1.5 rounded-full mt-0.5 ${
                n.type === 'warning' ? 'bg-orange-500/10 text-orange-400' :
                n.type === 'success' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'
              }`}>
                {n.type === 'warning' ? <AlertTriangle size={14} /> : n.type === 'success' ? <Check size={14} /> : <Info size={14} />}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors">{n.title}</p>
                <p className="text-xs text-gray-500 mt-1">{n.msg}</p>
                <p className="text-[10px] text-gray-600 mt-2 font-mono">{n.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 bg-gray-900/50 text-center">
        <button className="text-xs text-gray-400 hover:text-white transition-colors">View Activity Log</button>
      </div>
    </div>
  );
};

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onNavigate, currentUser }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden font-sans selection:bg-primary-500/30 selection:text-white">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 glass-panel transform transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1)
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0
        flex flex-col
      `}>
        {/* Logo */}
        <div className="h-24 flex items-center px-6 border-b border-white/5">
          <div className="relative w-12 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-indigo-800 flex items-center justify-center mr-3 shadow-lg shadow-indigo-500/20 group cursor-pointer overflow-hidden flex-shrink-0">
             <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="text-white font-bold text-sm tracking-tighter relative z-10">SAR</span>
          </div>
          <div className="overflow-hidden">
            <span className="block text-sm font-bold text-white tracking-tight uppercase whitespace-nowrap">
              SAR INDUSTRIES
            </span>
            <span className="block text-[10px] uppercase tracking-widest text-primary-400/80 font-semibold truncate">
              NETWORK
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-4 mb-4 mt-2">Platform Core</div>
          <NavItem 
            icon={LayoutDashboard} 
            label="Dashboard" 
            isActive={currentView === ViewState.DASHBOARD} 
            onClick={() => onNavigate(ViewState.DASHBOARD)} 
          />
          <NavItem 
            icon={Users} 
            label="Tenants" 
            isActive={currentView === ViewState.TENANTS} 
            onClick={() => onNavigate(ViewState.TENANTS)} 
          />
          <NavItem 
            icon={UserCog} 
            label="User Management" 
            isActive={currentView === ViewState.USER_MANAGEMENT} 
            onClick={() => onNavigate(ViewState.USER_MANAGEMENT)} 
          />
          <NavItem 
            icon={Package} 
            label="Products" 
            isActive={currentView === ViewState.PRODUCTS} 
            onClick={() => onNavigate(ViewState.PRODUCTS)} 
          />
          
          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-4 mt-8 mb-4">Intelligence & Ops</div>
          <NavItem 
            icon={Bot} 
            label="AI Copilot" 
            isActive={currentView === ViewState.AI_COPILOT} 
            onClick={() => onNavigate(ViewState.AI_COPILOT)} 
          />
          <NavItem 
            icon={Server} 
            label="Infrastructure" 
            isActive={currentView === ViewState.INFRASTRUCTURE} 
            onClick={() => onNavigate(ViewState.INFRASTRUCTURE)} 
          />
        </nav>

        {/* User Profile & Branding Footer */}
        <div className="border-t border-white/5 bg-gray-900/40">
          <div className="p-4">
            <div className="flex items-center space-x-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group mb-4">
              <div className="relative">
                <img src={currentUser.avatarUrl} alt="User" className="w-10 h-10 rounded-full border-2 border-gray-700 group-hover:border-primary-500 transition-colors object-cover" />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-gray-900 rounded-full"></span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate group-hover:text-primary-200 transition-colors">{currentUser.name}</p>
                <p className="text-[10px] text-gray-500 truncate uppercase tracking-wide">{currentUser.role.replace('_', ' ')}</p>
              </div>
              <button className="text-gray-500 hover:text-white transition-colors">
                <Settings size={16} />
              </button>
            </div>
            
            {/* License Info */}
            <div className="pt-3 border-t border-white/5 text-[10px] text-gray-600 space-y-1">
              <div className="flex items-center text-primary-500/80 font-medium">
                <ShieldCheck size={10} className="mr-1.5" />
                <span>Private License</span>
              </div>
              <p>Fully Owned by <span className="text-gray-500">SAR INDUSTRIES NETWORK</span></p>
              <p>© {new Date().getFullYear()} All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Gradient Overlay for content background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-925 to-gray-950 -z-10"></div>

        {/* Header */}
        <header className="h-20 glass-header flex items-center justify-between px-8 sticky top-0 z-40">
          <button 
            className="md:hidden text-gray-400 hover:text-white mr-4 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu size={24} />
          </button>
          
          <div className="flex-1 max-w-2xl hidden md:block">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-400 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search SAR Network resources, logs, or ask AI..." 
                className="w-full bg-gray-900/50 border border-white/10 text-gray-300 text-sm rounded-2xl pl-12 pr-4 py-2.5 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 focus:bg-gray-900/80 transition-all placeholder:text-gray-600"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex space-x-1">
                 <span className="text-[10px] bg-white/5 border border-white/10 rounded px-1.5 py-0.5 text-gray-500 font-mono">⌘K</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-6 ml-4">
            <div className="hidden lg:flex items-center space-x-2">
              <div className="flex items-center space-x-1.5 bg-green-500/10 border border-green-500/20 px-3 py-1.5 rounded-full">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-xs font-medium text-green-400">System Nominal</span>
              </div>
            </div>

            <div className="relative">
              <button 
                className={`relative group p-2 rounded-full transition-colors ${isNotifOpen ? 'bg-white/10' : 'hover:bg-white/5'}`}
                onClick={() => setIsNotifOpen(!isNotifOpen)}
              >
                <Bell size={20} className={`transition-colors ${isNotifOpen ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 border-2 border-gray-900 rounded-full animate-pulse-slow"></span>
              </button>
              <NotificationDropdown isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-auto p-6 md:p-10 scroll-smooth">
          <div className="max-w-7xl mx-auto animate-fade-in">
            {children}
          </div>
        </div>
      </main>
      
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};