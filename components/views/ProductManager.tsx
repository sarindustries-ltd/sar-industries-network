import React, { useState } from 'react';
import { Product } from '../../types';
import { generateProductDescription, suggestProductPricing } from '../../services/geminiService';
import { Edit2, Trash2, Plus, Sparkles, MoreHorizontal, X, Tag, CheckSquare, Square } from 'lucide-react';

const initialProducts: Product[] = [
  { id: '1', name: 'Nexus CRM Core', category: 'SaaS', price: 99, status: 'published', sales: 120, description: 'Complete CRM solution.', lastUpdated: '2023-10-15' },
  { id: '2', name: 'Analytics Pro', category: 'Data', price: 149, status: 'draft', sales: 0, description: '', lastUpdated: '2023-10-12' },
  { id: '3', name: 'Cloud Storage 1TB', category: 'Infrastructure', price: 19, status: 'published', sales: 850, description: 'Secure storage.', lastUpdated: '2023-10-10' },
];

export const ProductManager: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product>>({});
  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
  const [isSuggestingPrice, setIsSuggestingPrice] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const handleGenerateDesc = async () => {
    if (!editingProduct.name || !editingProduct.category) return;
    setIsGeneratingDesc(true);
    const desc = await generateProductDescription(editingProduct.name, editingProduct.category);
    setEditingProduct(prev => ({ ...prev, description: desc }));
    setIsGeneratingDesc(false);
  };

  const handleSuggestPrice = async () => {
    if (!editingProduct.name || !editingProduct.category) return;
    setIsSuggestingPrice(true);
    const priceStr = await suggestProductPricing(
      editingProduct.name, 
      editingProduct.category, 
      editingProduct.description || ''
    );
    const price = parseFloat(priceStr) || 0;
    setEditingProduct(prev => ({ ...prev, price }));
    setIsSuggestingPrice(false);
  };

  const handleSave = () => {
    if (editingProduct.id) {
      setProducts(products.map(p => p.id === editingProduct.id ? { ...p, ...editingProduct } as Product : p));
    } else {
      const newProduct: Product = {
        ...editingProduct,
        id: Math.random().toString(36).substr(2, 9),
        sales: 0,
        lastUpdated: new Date().toISOString().split('T')[0],
        status: editingProduct.status || 'draft'
      } as Product;
      setProducts([...products, newProduct]);
    }
    setIsModalOpen(false);
    setEditingProduct({});
  };

  const toggleSelection = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  const toggleAll = () => {
    if (selectedIds.size === products.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(products.map(p => p.id)));
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Product Catalog</h1>
          <p className="text-gray-400 mt-1">Manage digital services, pricing strategies, and AI content.</p>
        </div>
        <div className="flex space-x-3">
          {selectedIds.size > 0 && (
            <button className="flex items-center space-x-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-4 py-2.5 rounded-xl transition-all">
               <Trash2 size={16} />
               <span className="font-medium">Delete ({selectedIds.size})</span>
            </button>
          )}
          <button 
            onClick={() => { setEditingProduct({}); setIsModalOpen(true); }}
            className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-500 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40"
          >
            <Plus size={18} />
            <span className="font-medium">Add Product</span>
          </button>
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden border border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/5 text-gray-400 text-xs uppercase tracking-wider">
                <th className="p-5 w-10 text-center">
                  <button onClick={toggleAll} className="text-gray-500 hover:text-white">
                    {selectedIds.size === products.length && products.length > 0 ? <CheckSquare size={18} /> : <Square size={18} />}
                  </button>
                </th>
                <th className="p-5 font-semibold">Product Name</th>
                <th className="p-5 font-semibold">Category</th>
                <th className="p-5 font-semibold">Price</th>
                <th className="p-5 font-semibold">Status</th>
                <th className="p-5 font-semibold">Sales</th>
                <th className="p-5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {products.map((product, index) => (
                <tr 
                  key={product.id} 
                  className={`transition-colors group animate-slide-up ${selectedIds.has(product.id) ? 'bg-primary-900/10' : 'hover:bg-white/5'}`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <td className="p-5 text-center">
                    <button onClick={() => toggleSelection(product.id)} className={`text-gray-500 hover:text-white ${selectedIds.has(product.id) ? 'text-primary-400' : ''}`}>
                       {selectedIds.has(product.id) ? <CheckSquare size={18} /> : <Square size={18} />}
                    </button>
                  </td>
                  <td className="p-5">
                    <div className="font-semibold text-white">{product.name}</div>
                    <div className="text-xs text-gray-500 truncate max-w-[200px] mt-0.5">{product.description || 'No description'}</div>
                  </td>
                  <td className="p-5">
                    <span className="bg-gray-800/50 border border-gray-700 text-gray-300 rounded-md px-2.5 py-1 text-xs font-medium">
                      {product.category}
                    </span>
                  </td>
                  <td className="p-5 text-white font-mono text-sm">${product.price}</td>
                  <td className="p-5">
                    <div className="flex items-center space-x-2">
                       <span className={`w-2 h-2 rounded-full ${
                          product.status === 'published' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' :
                          product.status === 'draft' ? 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.6)]' :
                          'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]'
                       }`}></span>
                       <span className={`text-xs font-medium ${
                          product.status === 'published' ? 'text-green-400' :
                          product.status === 'draft' ? 'text-yellow-400' :
                          'text-red-400'
                       }`}>
                         {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                       </span>
                    </div>
                  </td>
                  <td className="p-5 text-gray-300 text-sm">{product.sales}</td>
                  <td className="p-5 text-right">
                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => { setEditingProduct(product); setIsModalOpen(true); }}
                        className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="relative glass-panel w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border border-white/10 animate-fade-in">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-gray-900/50">
              <h2 className="text-xl font-bold text-white tracking-tight">
                {editingProduct.id ? 'Edit Product' : 'New Product'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-5 overflow-y-auto bg-gray-900/40">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Product Name</label>
                <input 
                  type="text" 
                  className="w-full bg-gray-950/50 border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none transition-all placeholder:text-gray-600"
                  value={editingProduct.name || ''}
                  onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                  placeholder="e.g., Enterprise Analytics Bundle"
                />
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Category</label>
                  <div className="relative">
                    <select 
                      className="w-full bg-gray-950/50 border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none appearance-none"
                      value={editingProduct.category || ''}
                      onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}
                    >
                      <option value="">Select...</option>
                      <option value="SaaS">SaaS</option>
                      <option value="Data">Data</option>
                      <option value="Infrastructure">Infrastructure</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                      <MoreHorizontal size={14} className="rotate-90" />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Price ($)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      className="w-full bg-gray-950/50 border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none"
                      value={editingProduct.price || ''}
                      onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})}
                    />
                     <button 
                      onClick={handleSuggestPrice}
                      disabled={isSuggestingPrice || !editingProduct.name}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-primary-400 hover:text-primary-300 disabled:opacity-50 transition-colors bg-primary-900/30 rounded-lg"
                      title="AI Price Suggestion"
                    >
                      <Tag size={16} className={isSuggestingPrice ? 'animate-pulse' : ''} />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Description</label>
                  <button 
                    onClick={handleGenerateDesc}
                    disabled={isGeneratingDesc || !editingProduct.name}
                    className="text-xs flex items-center text-primary-400 hover:text-primary-300 disabled:opacity-50 transition-colors"
                  >
                    <Sparkles size={12} className={`mr-1.5 ${isGeneratingDesc ? 'animate-spin' : ''}`} />
                    {isGeneratingDesc ? 'Generating...' : 'AI Generate'}
                  </button>
                </div>
                <textarea 
                  className="w-full bg-gray-950/50 border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none h-32 resize-none leading-relaxed"
                  value={editingProduct.description || ''}
                  onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}
                  placeholder="Enter a description or use AI to generate one..."
                />
              </div>

               <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Status</label>
                  <div className="flex space-x-1 bg-gray-950/50 p-1 rounded-xl border border-gray-700/50">
                    {['published', 'draft', 'archived'].map(s => (
                      <button 
                        key={s} 
                        onClick={() => setEditingProduct({...editingProduct, status: s as any})}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                          editingProduct.status === s 
                          ? 'bg-primary-600 text-white shadow-lg' 
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </button>
                    ))}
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
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};