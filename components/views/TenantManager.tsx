import React, { useState } from 'react';
import { Tenant } from '../../types';
import { MoreVertical, Search, Filter, Plus, Building2, X, BarChart, Shield, Key } from 'lucide-react';

const mockTenants: Tenant[] = [
  { id: '1', name: 'Acme Corp', status: 'active', plan: 'enterprise', usersCount: 154, mrr: 2500, region: 'US-East' },
  { id: '2', name: 'Stark Industries', status: 'active', plan: 'growth', usersCount: 89, mrr: 1200, region: 'EU-West' },
  { id: '3', name: 'Wayne Enterprises', status: 'suspended', plan: 'enterprise', usersCount: 450, mrr: 5000, region: 'US-West' },
  { id: '4', name: 'Cyberdyne Systems', status: 'pending', plan: 'starter', usersCount: 5, mrr: 299, region: 'AP-North' },
];

export const TenantManager: React.FC = () => {
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);

  return (
    <div className="space-y-8 animate-fade-in relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Tenant Management</h1>
          <p className="text-gray-400 mt-1">Monitor workspaces, subscription plans, and regional distribution.</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-gray-300 hover:bg-white/10 text-sm font-medium transition-colors">
             <Filter size={16} />
             <span>Filter View</span>
          </button>
          <button className="flex items-center space-x-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium shadow-lg shadow-primary-900/20 transition-all hover:shadow-primary-900/40">
            <Plus size={16} />
            <span>Create Tenant</span>
          </button>
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden border border-white/5">
        <div className="p-5 border-b border-white/5 flex items-center justify-between bg-white/5">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input 
              type="text" 
              placeholder="Search by company name, ID, or region..." 
              className="w-full bg-gray-950/50 border border-gray-700/50 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none transition-all placeholder:text-gray-600"
            />
          </div>
          <div className="text-sm text-gray-500 hidden md:block">
            Showing <span className="text-white font-medium">{mockTenants.length}</span> active tenants
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 text-gray-400 text-xs uppercase tracking-wider bg-white/5">
                <th className="p-5 font-semibold">Company</th>
                <th className="p-5 font-semibold">Status</th>
                <th className="p-5 font-semibold">Plan</th>
                <th className="p-5 font-semibold">Users</th>
                <th className="p-5 font-semibold">MRR</th>
                <th className="p-5 font-semibold">Region</th>
                <th className="p-5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {mockTenants.map((tenant, index) => (
                <tr 
                  key={tenant.id} 
                  onClick={() => setSelectedTenant(tenant)}
                  className="hover:bg-white/5 transition-colors group animate-slide-up cursor-pointer"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <td className="p-5">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 border border-gray-700 group-hover:border-gray-600 transition-colors">
                        <Building2 size={20} />
                      </div>
                      <div className="font-semibold text-white">{tenant.name}</div>
                    </div>
                  </td>
                  <td className="p-5">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      tenant.status === 'active' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                      tenant.status === 'suspended' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                      'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                        tenant.status === 'active' ? 'bg-green-500 animate-pulse' :
                        tenant.status === 'suspended' ? 'bg-red-500' :
                        'bg-yellow-500'
                      }`}></span>
                      {tenant.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-5">
                    <span className={`text-xs px-2 py-1 rounded border capitalize ${
                       tenant.plan === 'enterprise' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300' :
                       tenant.plan === 'growth' ? 'bg-blue-500/10 border-blue-500/20 text-blue-300' :
                       'bg-gray-500/10 border-gray-500/20 text-gray-400'
                    }`}>
                      {tenant.plan}
                    </span>
                  </td>
                  <td className="p-5 text-gray-300 text-sm font-medium">{tenant.usersCount.toLocaleString()}</td>
                  <td className="p-5 text-white text-sm font-mono">${tenant.mrr.toLocaleString()}</td>
                  <td className="p-5 text-gray-400 text-sm">{tenant.region}</td>
                  <td className="p-5 text-right">
                    <button className="text-gray-500 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tenant Details Drawer */}
      {selectedTenant && (
        <div className="fixed inset-y-0 right-0 w-full max-w-md bg-gray-900/95 backdrop-blur-xl border-l border-white/10 shadow-2xl z-50 animate-slide-up p-6 flex flex-col">
           <div className="flex items-center justify-between mb-8">
             <div>
               <h2 className="text-2xl font-bold text-white tracking-tight">{selectedTenant.name}</h2>
               <p className="text-gray-400 text-sm">ID: {selectedTenant.id}</p>
             </div>
             <button 
                onClick={() => setSelectedTenant(null)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
             >
               <X size={20} />
             </button>
           </div>

           <div className="space-y-6 flex-1 overflow-y-auto">
             <div className="glass-card p-4 rounded-xl">
               <h3 className="text-sm font-semibold text-gray-300 mb-3 flex items-center">
                 <Shield size={16} className="mr-2 text-primary-400"/> Subscription Status
               </h3>
               <div className="flex justify-between items-center bg-gray-950/50 p-3 rounded-lg border border-white/5">
                 <span className="text-sm text-gray-400">Current Plan</span>
                 <span className="text-sm font-bold text-white uppercase">{selectedTenant.plan}</span>
               </div>
               <div className="flex justify-between items-center bg-gray-950/50 p-3 rounded-lg border border-white/5 mt-2">
                 <span className="text-sm text-gray-400">Monthly Revenue</span>
                 <span className="text-sm font-mono text-green-400">${selectedTenant.mrr}</span>
               </div>
             </div>

             <div className="glass-card p-4 rounded-xl">
               <h3 className="text-sm font-semibold text-gray-300 mb-3 flex items-center">
                 <BarChart size={16} className="mr-2 text-blue-400"/> Usage Statistics
               </h3>
               <div className="space-y-3">
                 <div>
                   <div className="flex justify-between text-xs text-gray-400 mb-1">
                     <span>API Calls</span>
                     <span>85%</span>
                   </div>
                   <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                     <div className="h-full w-[85%] bg-blue-500 rounded-full"></div>
                   </div>
                 </div>
                 <div>
                   <div className="flex justify-between text-xs text-gray-400 mb-1">
                     <span>Storage</span>
                     <span>42%</span>
                   </div>
                   <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                     <div className="h-full w-[42%] bg-purple-500 rounded-full"></div>
                   </div>
                 </div>
               </div>
             </div>
             
             <div className="glass-card p-4 rounded-xl">
               <h3 className="text-sm font-semibold text-gray-300 mb-3 flex items-center">
                 <Key size={16} className="mr-2 text-yellow-400"/> API Management
               </h3>
               <div className="flex items-center justify-between p-3 bg-gray-950/50 rounded-lg border border-white/5">
                 <span className="text-xs font-mono text-gray-500 truncate max-w-[150px]">sk_live_...9f2a</span>
                 <button className="text-xs text-primary-400 hover:text-white transition-colors">Revoke</button>
               </div>
             </div>
           </div>
           
           <div className="pt-6 border-t border-white/10 grid grid-cols-2 gap-3">
             <button className="py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium text-sm transition-colors border border-white/10">
               Reset Password
             </button>
             <button className="py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 font-medium text-sm transition-colors border border-red-500/20">
               Suspend Access
             </button>
           </div>
        </div>
      )}
    </div>
  );
};