import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Filter, MoreVertical, LayoutGrid, List } from 'lucide-react';
import { products as initialProducts } from '../data/products';

export default function AdminProducts() {
    const [products, setProducts] = useState(initialProducts);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black text-gray-900 dark:text-white">Inventory Management</h1>
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-widest mt-1">Manage your {products.length} products</p>
                </div>
                <button className="bg-orange-600 text-white px-6 py-3 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/20 active:scale-95">
                    <Plus size={20} /> Add New Product
                </button>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between dark:bg-gray-900 dark:border-gray-800">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search products by name or category..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 bg-gray-50 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-orange-500 dark:bg-gray-800 dark:text-white"
                    />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-100 transition-colors dark:bg-gray-800 dark:text-gray-400">
                        <Filter size={18} /> Filters
                    </button>
                    <div className="h-10 w-px bg-gray-100 dark:bg-gray-800 mx-1 hidden md:block"></div>
                    <div className="flex bg-gray-50 p-1 rounded-xl dark:bg-gray-800">
                        <button className="p-2 bg-white rounded-lg shadow-sm text-orange-600 dark:bg-gray-700"><LayoutGrid size={18} /></button>
                        <button className="p-2 text-gray-400"><List size={18} /></button>
                    </div>
                </div>
            </div>

            {/* Product Table */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden dark:bg-gray-900 dark:border-gray-800">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 text-gray-400 text-[10px] uppercase font-black tracking-widest dark:bg-gray-800">
                                <th className="px-8 py-5">Product Info</th>
                                <th className="px-8 py-5">Category</th>
                                <th className="px-8 py-5">Price</th>
                                <th className="px-8 py-5">Stock Status</th>
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                            {filteredProducts.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-gray-100 rounded-xl p-1 dark:bg-gray-800">
                                                <img src={product.image} className="w-full h-full object-contain" alt="" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900 dark:text-white text-sm">{product.name}</p>
                                                <p className="text-xs text-gray-400 font-bold">{product.quantityLabel}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-black uppercase rounded-lg dark:bg-blue-900/20">
                                            {product.category}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 font-black text-gray-900 dark:text-white">₹{product.price}</td>
                                    <td className="px-8 py-5">
                                        {product.stock === 0 ? (
                                            <span className="flex items-center gap-1.5 text-red-500 font-black text-xs uppercase tracking-tighter">
                                                <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Out of Stock
                                            </span>
                                        ) : product.stock < 10 ? (
                                            <span className="flex items-center gap-1.5 text-orange-600 font-black text-xs uppercase tracking-tighter">
                                                <div className="w-1.5 h-1.5 rounded-full bg-orange-600"></div> Low: {product.stock}
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-1.5 text-green-600 font-black text-xs uppercase tracking-tighter">
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-600"></div> In Stock: {product.stock}
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors dark:hover:bg-blue-900/20">
                                                <Edit2 size={18} />
                                            </button>
                                            <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors dark:hover:bg-red-900/20">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredProducts.length === 0 && (
                    <div className="py-20 text-center">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 dark:bg-gray-800">
                            <Search size={32} className="text-gray-200" />
                        </div>
                        <p className="text-gray-500 font-bold">No products found for "{searchTerm}"</p>
                    </div>
                )}
            </div>
        </div>
    );
}
