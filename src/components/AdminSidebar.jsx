import React from 'react';
import { LayoutDashboard, Package, Tag, ShoppingCart, Users, Bell, LogOut, Home, X } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';

export default function AdminSidebar({ isOpen, onClose }) {
    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
        { icon: Package, label: 'Products', path: '/admin/products' },
        { icon: Tag, label: 'Categories', path: '/admin/categories' },
        { icon: ShoppingCart, label: 'Orders', path: '/admin/orders' },
        { icon: Users, label: 'Users', path: '/admin/users' },
        { icon: Bell, label: 'Coupons', path: '/admin/coupons' },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            <aside className={`fixed top-0 left-0 z-50 h-full w-72 bg-gray-900 text-white transform transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-6 flex items-center justify-between border-b border-gray-800">
                    <Link to="/home" className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center font-black text-xl italic shadow-lg shadow-orange-600/20">S</div>
                        <span className="text-xl font-black tracking-tight">Smart<span className="text-orange-500">Stock</span></span>
                    </Link>
                    <button onClick={onClose} className="lg:hidden p-2 hover:bg-gray-800 rounded-lg">
                        <X size={20} />
                    </button>
                </div>

                <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100%-180px)] mt-4">
                    <p className="px-4 text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Main Menu</p>
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/admin'}
                            onClick={() => window.innerWidth < 1024 && onClose()}
                            className={({ isActive }) => `
                flex items-center gap-4 px-4 py-3.5 rounded-xl font-bold transition-all group
                ${isActive
                                    ? 'bg-orange-600 text-white shadow-xl shadow-orange-600/10'
                                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'}
              `}
                        >
                            <item.icon size={20} className="text-gray-500 group-hover:text-white" />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="absolute bottom-0 left-0 w-full p-4 border-t border-gray-800 space-y-2">
                    <Link
                        to="/home"
                        className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-gray-400 font-bold hover:bg-gray-800 hover:text-white transition-all"
                    >
                        <Home size={20} />
                        Back to Home
                    </Link>
                    <button className="flex items-center gap-4 w-full px-4 py-3.5 rounded-xl text-red-500 font-bold hover:bg-red-500/10 transition-all">
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>
        </>
    );
}
