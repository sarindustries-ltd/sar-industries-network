import React, { useState } from 'react';
import { UserRole } from '../../types';
import { 
  Shield, 
  Search, 
  Plus, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  X, 
  CheckCircle, 
  Ban, 
  Key, 
  ShieldAlert, 
  Briefcase 
} from 'lucide-react';

interface ExtendedUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  status: 'active' | 'suspended';
  lastActive: string;
}

const initialUsers: ExtendedUser[] = [
  { id: 'u1', name: 'Saiful Alam Rafi', email: 'founder@sar-industries.net', role: UserRole.SUPER_ADMIN, avatarUrl: 'https://ui-avatars.com/api/?name=Saiful+Alam+Rafi&background=6366f1&color=fff', status: 'active', lastActive: 'Just now' },
  { id: 'u2', name: 'Alice Chen', email: 'alice.c@techcorp.com', role: UserRole.TENANT_ADMIN, avatarUrl: 'https://ui-avatars.com/api/?name=Alice+Chen&background=22d3ee&color=fff', status: 'active', lastActive: '2 hours ago' },
  { id: 'u3', name: 'Robert Fox', email: 'r.fox@example.com', role: UserRole.USER, avatarUrl: 'https://ui-avatars.com/api/?name=Robert+Fox&background=f472b6&color=fff', status: 'suspended', lastActive: '5 days ago' },
  { id: 'u4', name: 'David Smith', email: 'd.smith@stark-ind.com', role: UserRole.TENANT_ADMIN, avatarUrl: 'https://ui-avatars.com/api/?name=David+Smith&background=facc15&color=fff', status: 'active', lastActive: '10 mins ago' },
];

const RoleBadge = ({ role }: { role: UserRole }) => {
  const styles = {
    [UserRole.SUPER_ADMIN]: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    [UserRole.TENANT_ADMIN]: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    [UserRole.USER]: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border uppercase tracking-wide ${styles[role]}`}>
      {role.replace('_', ' ')}
    </span>
  );
};

export const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<ExtendedUser[]>(initialUsers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<Partial<ExtendedUser>>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'ALL' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this user from the SAR Network?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const handleSave = () => {
    if (editingUser.id) {
      setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...editingUser } as ExtendedUser : u));
    } else {
      const newUser: ExtendedUser = {
        ...editingUser,
        id: Math.random().toString(36).substr(2, 9),
        avatarUrl: `https://ui-avatars.com/api/?name=${editingUser.name}&background=random`,
        status: editingUser.status || 'active',
        lastActive: 'Never',
      } as ExtendedUser;
      setUsers([...users, newUser]);
    }
    setIsModalOpen(false);
    setEditingUser({});
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">User Management</h1>
          <p className="text-gray-400 mt-1">RBAC configuration, account security, and identity governance.</p>
        </div>
        <button 
          onClick={() => { setEditingUser({ role: UserRole.USER, status: 'active' }); setIsModalOpen(true); }}
          className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-500 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40"
        >
          <Plus size={18} />
          <span className="font-medium">Add User</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Total Users</p>
            <h4 className="text-2xl font-bold text-white mt-1">{users.length}</h4>
          </div>
          <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
            <Briefcase size={24} />
          </div>
        </div>
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Active Admins</p>
            <h4 className="text-2xl font-bold text-white mt-1">{users.filter(u => u.role !== UserRole.USER).length}</h4>
          </div>
          <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
            <ShieldAlert size={24} />
          </div>
        </div>
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Suspended</p>
            <h4 className="text-2xl font-bold text-white mt-1">{users.filter(u => u.status === 'suspended').length}</h4>
          </div>
          <div className="p-3 bg-red-500/10 rounded-xl text-red-400">
            <Ban size={24} />
          </div>
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden border border-white/5">
        {/* Filters */}
        <div className="p-5 border-b border-white/5 flex flex-col sm:flex-row gap-4 justify-between items-center bg-white/5">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input 
              type="text" 
              placeholder="Search users..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-950/50 border border-gray-700/50 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none transition-all placeholder:text-gray-600"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
            <button 
              onClick={() => setRoleFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${roleFilter === 'ALL' ? 'bg-primary-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
            >
              All
            </button>
            <button 
              onClick={() => setRoleFilter(UserRole.SUPER_ADMIN)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${roleFilter === UserRole.SUPER_ADMIN ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
            >
              Super Admins
            </button>
            <button 
              onClick={() => setRoleFilter(UserRole.USER)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${roleFilter === UserRole.USER ? 'bg-gray-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
            >
              Users
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 text-gray-400 text-xs uppercase tracking-wider bg-white/5">
                <th className="p-5 font-semibold">User Identity</th>
                <th className="p-5 font-semibold">Role & Access</th>
                <th className="p-5 font-semibold">Status</th>
                <th className="p-5 font-semibold">Last Active</th>
                <th className="p-5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredUsers.map((user, index) => (
                <tr 
                  key={user.id} 
                  className="hover:bg-white/5 transition-colors group animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <td className="p-5">
                    <div className="flex items-center space-x-3">
                      <img src={user.avatarUrl} alt="" className="w-10 h-10 rounded-full border border-gray-700" />
                      <div>
                        <div className="font-semibold text-white">{user.name}</div>
                        <div className="text-xs text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-5">
                    <RoleBadge role={user.role} />
                  </td>
                  <td className="p-5">
                    <div className="flex items-center space-x-2">
                       {user.status === 'active' ? (
                         <div className="flex items-center text-green-400 text-xs font-medium bg-green-500/10 px-2.5 py-1 rounded-full border border-green-500/20">
                           <CheckCircle size={12} className="mr-1.5" /> Active
                         </div>
                       ) : (
                         <div className="flex items-center text-red-400 text-xs font-medium bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20">
                           <Ban size={12} className="mr-1.5" /> Suspended
                         </div>
                       )}
                    </div>
                  </td>
                  <td className="p-5 text-gray-400 text-sm">{user.lastActive}</td>
                  <td className="p-5 text-right">
                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => { setEditingUser(user); setIsModalOpen(true); }}
                        className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(user.id)}
                        className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal with RBAC Visualization */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="relative glass-panel w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border border-white/10 animate-fade-in">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-gray-900/50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-500/20 rounded-lg text-primary-400">
                  <Key size={20} />
                </div>
                <div>
                   <h2 className="text-xl font-bold text-white tracking-tight">
                    {editingUser.id ? 'Edit Access Control' : 'Provision New User'}
                  </h2>
                  <p className="text-xs text-gray-400">Manage identity, permissions and system access.</p>
                </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto bg-gray-900/40 flex flex-col md:flex-row gap-6">
              {/* Form Section */}
              <div className="flex-1 space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-950/50 border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none transition-all placeholder:text-gray-600"
                    value={editingUser.name || ''}
                    onChange={e => setEditingUser({...editingUser, name: e.target.value})}
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full bg-gray-950/50 border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none transition-all placeholder:text-gray-600"
                    value={editingUser.email || ''}
                    onChange={e => setEditingUser({...editingUser, email: e.target.value})}
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Assigned Role</label>
                  <div className="grid grid-cols-1 gap-2">
                    {Object.values(UserRole).map((role) => (
                      <button
                        key={role}
                        onClick={() => setEditingUser({...editingUser, role})}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-all text-left ${
                          editingUser.role === role 
                            ? 'bg-primary-600/10 border-primary-500 text-white' 
                            : 'bg-gray-950/30 border-gray-700/50 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        <span className="text-sm font-medium">{role.replace('_', ' ')}</span>
                        {editingUser.role === role && <CheckCircle size={16} className="text-primary-400" />}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Account Status</label>
                  <div className="flex items-center gap-4">
                     <label className="flex items-center gap-2 cursor-pointer group">
                       <input 
                        type="radio" 
                        name="status" 
                        checked={editingUser.status === 'active'} 
                        onChange={() => setEditingUser({...editingUser, status: 'active'})}
                        className="appearance-none w-4 h-4 rounded-full border border-gray-600 checked:bg-green-500 checked:border-green-500 transition-colors"
                       />
                       <span className="text-sm text-gray-300 group-hover:text-white">Active</span>
                     </label>
                     <label className="flex items-center gap-2 cursor-pointer group">
                       <input 
                        type="radio" 
                        name="status" 
                        checked={editingUser.status === 'suspended'} 
                        onChange={() => setEditingUser({...editingUser, status: 'suspended'})}
                        className="appearance-none w-4 h-4 rounded-full border border-gray-600 checked:bg-red-500 checked:border-red-500 transition-colors"
                       />
                       <span className="text-sm text-gray-300 group-hover:text-white">Suspended</span>
                     </label>
                  </div>
                </div>
              </div>

              {/* RBAC Visualizer */}
              <div className="w-full md:w-64 bg-gray-950/50 rounded-xl p-4 border border-white/5">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Effective Permissions</h4>
                <div className="space-y-2">
                   {editingUser.role === UserRole.SUPER_ADMIN && (
                     <>
                        <PermissionItem label="Full System Access" allowed />
                        <PermissionItem label="Manage Tenants" allowed />
                        <PermissionItem label="Billing Controls" allowed />
                        <PermissionItem label="View Audit Logs" allowed />
                        <PermissionItem label="Delete Data" allowed />
                     </>
                   )}
                   {editingUser.role === UserRole.TENANT_ADMIN && (
                     <>
                        <PermissionItem label="Full System Access" allowed={false} />
                        <PermissionItem label="Manage Tenants" allowed />
                        <PermissionItem label="Billing Controls" allowed />
                        <PermissionItem label="View Audit Logs" allowed />
                        <PermissionItem label="Delete Data" allowed={false} />
                     </>
                   )}
                   {editingUser.role === UserRole.USER && (
                     <>
                        <PermissionItem label="Full System Access" allowed={false} />
                        <PermissionItem label="Manage Tenants" allowed={false} />
                        <PermissionItem label="Billing Controls" allowed={false} />
                        <PermissionItem label="View Audit Logs" allowed={false} />
                        <PermissionItem label="Read Data" allowed />
                     </>
                   )}
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 text-[10px] text-gray-500 leading-tight">
                  Permissions are derived from the assigned role policy. To create custom policies, upgrade to Enterprise Plan.
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-white/10 flex justify-end space-x-3 bg-gray-900/50">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2.5 rounded-xl text-gray-300 hover:bg-white/10 transition-colors font-medium text-sm"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-medium text-sm transition-colors shadow-lg shadow-primary-600/20"
              >
                {editingUser.id ? 'Update User' : 'Create Account'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const PermissionItem = ({ label, allowed }: { label: string; allowed: boolean }) => (
  <div className="flex items-center justify-between py-1.5">
    <span className={`text-xs ${allowed ? 'text-gray-300' : 'text-gray-600'}`}>{label}</span>
    {allowed ? <CheckCircle size={14} className="text-green-500" /> : <Ban size={14} className="text-red-500/50" />}
  </div>
);