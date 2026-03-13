import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Bell, Search, Menu, User, Settings, Sun, Moon } from 'lucide-react';
import AdminSidebar from '../components/AdminSidebar';
import { useTheme } from '../context/ThemeContext';
import AdminDashboardAnalytics from './AdminDashboardAnalytics';
import AdminProducts from './AdminProducts';
import AdminOrders from './AdminOrders';

export default function AdminDashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { isDarkMode, toggleTheme } = useTheme();

    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
            <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="flex-1 flex flex-col lg:ml-72">
                {/* Top Header */}
                <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-30 dark:bg-gray-900 dark:border-gray-800">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-gray-500 hover:bg-gray-50 rounded-xl dark:hover:bg-gray-800">
                            <Menu size={24} />
                        </button>
                        <div className="hidden md:flex items-center gap-3 bg-gray-50 px-4 py-2.5 rounded-2xl border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
                            <Search size={18} className="text-gray-400" />
                            <input type="text" placeholder="Search orders, docs..." className="bg-transparent border-none outline-none text-sm font-bold text-gray-700 dark:text-white" />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2.5 text-gray-500 hover:bg-gray-50 rounded-xl transition-all dark:text-gray-400 dark:hover:bg-gray-800">
                            <Bell size={20} />
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
                        </button>
                        <div className="h-8 w-px bg-gray-100 dark:bg-gray-800 mx-2"></div>
                        <div className="flex items-center gap-3">
                            <div className="hidden sm:block text-right">
                                <p className="text-sm font-black text-gray-900 dark:text-white">Admin User</p>
                                <p className="text-[10px] font-bold text-orange-600 uppercase tracking-widest">Super Admin</p>
                            </div>
                            <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center text-white font-black overflow-hidden shadow-lg">
                                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <main className="p-6 md:p-10 flex-1">
                    <Routes>
                        <Route path="/" element={<AdminDashboardAnalytics />} />
                        <Route path="/products" element={<AdminProducts />} />
                        <Route path="/orders" element={<AdminOrders />} />
                        <Route path="/categories" element={<div className="flex flex-col items-center justify-center h-[500px] text-center">
                            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 dark:bg-gray-800">
                                <ShieldCheck size={48} className="text-gray-200" />
                            </div>
                            <h2 className="text-xl font-black text-gray-900 dark:text-white mb-2">Category Management</h2>
                            <p className="text-gray-500 font-bold max-w-xs">This feature is currently under active development. Stay tuned!</p>
                        </div>} />
                        <Route path="/users" element={<div className="flex flex-col items-center justify-center h-[500px] text-center">
                            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 dark:bg-gray-800">
                                <Users size={48} className="text-gray-200" />
                            </div>
                            <h2 className="text-xl font-black text-gray-900 dark:text-white mb-2">User Management</h2>
                            <p className="text-gray-500 font-bold max-w-xs">User roles and permissions management will be available in the next release.</p>
                        </div>} />
                        <Route path="/coupons" element={<div className="flex flex-col items-center justify-center h-[500px] text-center">
                            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 dark:bg-gray-800">
                                <Percent size={48} className="text-gray-200" />
                            </div>
                            <h2 className="text-xl font-black text-gray-900 dark:text-white mb-2">Campaign Manager</h2>
                            <p className="text-gray-500 font-bold max-w-xs">Create and manage marketing coupons and seasonal discounts here.</p>
                        </div>} />
                    </Routes>
                </main>
            </div>
        </div>
    );
}
