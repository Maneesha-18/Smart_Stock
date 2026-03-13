import React from 'react';
import { X, User, ShoppingBag, Ticket, MapPin, Heart, Gift, Bell, Settings, LogOut, ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HamburgerMenu({ isOpen, onClose, user, setUser }) {
    const handleLogout = () => {
        setUser(null);
        onClose();
    };
    const menuItems = [
        { icon: Home, label: 'Home', path: '/home' },
        { icon: User, label: 'My Profile', path: '/profile' },
        { icon: ShoppingBag, label: 'My Orders', path: '/orders' },
        { icon: Ticket, label: 'Coupons', path: '/coupons' },
        { icon: MapPin, label: 'Saved Addresses', path: '/addresses' },
        { icon: Heart, label: 'Wishlist', path: '/wishlist' },
        { icon: Gift, label: 'Gift Cards', path: '/gift-cards' },
        { icon: Bell, label: 'Notifications', path: '/notifications' },
    ];

    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            {/* Drawer */}
            <div className={`fixed top-0 left-0 h-full w-[280px] sm:w-[320px] bg-white z-[70] shadow-2xl transition-transform duration-500 ease-out transform dark:bg-gray-900 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-orange-600 text-white dark:border-gray-800">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                            <User size={20} />
                        </div>
                        <div>
                            <p className="text-xs font-bold opacity-80">Welcome,</p>
                            <p className="font-black text-sm uppercase tracking-wider">{user ? user.name : 'Guest User'}</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="py-4 overflow-y-auto h-[calc(100%-80px)] scrollbar-none">
                    {menuItems.map((item, index) => (
                        <Link
                            key={index}
                            to={item.path}
                            onClick={onClose}
                            className="flex items-center justify-between px-6 py-4 hover:bg-orange-50 transition-colors group dark:hover:bg-gray-800"
                        >
                            <div className="flex items-center gap-4">
                                <item.icon size={20} className="text-gray-400 group-hover:text-orange-600 transition-colors dark:text-gray-500" />
                                <span className="font-bold text-gray-700 group-hover:text-gray-900 transition-colors dark:text-gray-300 dark:group-hover:text-white">
                                    {item.label}
                                </span>
                            </div>
                            <ChevronRight size={16} className="text-gray-300 group-hover:text-orange-600 transition-colors" />
                        </Link>
                    ))}

                    <div className="mt-8 pt-8 border-t border-gray-100 px-6 dark:border-gray-800">
                        {user ? (
                            <button 
                                onClick={handleLogout}
                                className="flex items-center gap-4 w-full text-red-500 font-bold hover:bg-red-50 p-4 rounded-xl transition-colors dark:hover:bg-red-900/10"
                            >
                                <LogOut size={20} />
                                Logout Session
                            </button>
                        ) : (
                            <Link
                                to="/login"
                                onClick={onClose}
                                className="flex items-center gap-4 w-full text-orange-600 font-bold hover:bg-orange-50 p-4 rounded-xl transition-colors dark:hover:bg-orange-900/10"
                            >
                                <User size={20} />
                                Login to Account
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
