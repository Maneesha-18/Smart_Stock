import React, { useState } from 'react';
import { Package, Heart, MapPin, Ticket, Bell, LogOut, ChevronRight, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function UserDashboard() {
    const [activeTab, setActiveTab] = useState('orders');

    const tabs = [
        { id: 'orders', label: 'My Orders', icon: Package },
        { id: 'wishlist', label: 'Wishlist', icon: Heart },
        { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
        { id: 'coupons', label: 'Coupons', icon: Ticket },
        { id: 'giftcards', label: 'Gift Cards', icon: Gift },
        { id: 'notifications', label: 'Notifications', icon: Bell },
    ];

    return (
        <div className="flex-1 bg-gray-50 py-8 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-8 tracking-tight">My Account</h1>

                <div className="flex flex-col md:flex-row gap-8">

                    {/* Sidebar */}
                    <div className="w-full md:w-72 flex-shrink-0 space-y-2">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4 mb-4">
                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-2xl">
                                MR
                            </div>
                            <div>
                                <h2 className="font-bold text-gray-900 text-lg">Maneesha R</h2>
                                <p className="text-sm text-gray-500">+91 98765 43210</p>
                            </div>
                        </div>

                        <div className="bg-white shadow-sm rounded-2xl border border-gray-100 overflow-hidden">
                            {tabs.map(tab => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full flex items-center justify-between p-4 transition-colors border-l-4 ${activeTab === tab.id
                                            ? 'bg-orange-50 border-orange-500 text-orange-700 font-bold'
                                            : 'border-transparent text-gray-600 hover:bg-gray-50 hover:text-orange-600 font-medium'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Icon size={20} className={activeTab === tab.id ? 'text-orange-600' : 'text-gray-400'} />
                                            {tab.label}
                                        </div>
                                        <ChevronRight size={16} className={activeTab === tab.id ? 'text-orange-500' : 'text-gray-300'} />
                                    </button>
                                );
                            })}

                            <div className="border-t border-gray-100 mt-2 p-2">
                                <button className="w-full flex items-center gap-3 p-4 text-red-600 font-bold hover:bg-red-50 rounded-xl transition-colors">
                                    <LogOut size={20} /> Logout
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 min-h-[500px] bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                        {activeTab === 'orders' && (
                            <div className="animate-in fade-in duration-300">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Orders</h2>

                                <div className="space-y-4">
                                    {[1, 2].map((order) => (
                                        <div key={order} className="border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <p className="text-sm text-gray-500 mb-1">Order #ORD-{98765 + (order * 102)}</p>
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                        Delivered
                                                    </span>
                                                </div>
                                                <p className="font-bold text-lg text-gray-900">₹450</p>
                                            </div>
                                            <div className="flex items-center gap-4 border-t border-gray-50 pt-4">
                                                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xs font-bold text-gray-500">Img</div>
                                                <div className="text-sm font-medium text-gray-700">Farm Fresh Apples + 2 more items</div>
                                            </div>
                                            <div className="mt-4 flex gap-3">
                                                <button className="flex-1 py-2 border border-gray-200 rounded-lg font-bold text-sm hover:bg-gray-50">View Details</button>
                                                <button className="flex-1 py-2 bg-orange-600 text-white rounded-lg font-bold text-sm hover:bg-orange-700 shadow-sm">Reorder</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'coupons' && (
                            <div className="animate-in fade-in duration-300">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <Ticket className="text-orange-600" /> My Coupons
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {[
                                        { code: 'SAVE20', title: '20% OFF', desc: 'On orders above ₹100' },
                                        { code: 'FREESHIP', title: 'Free Delivery', desc: 'Limited time offer' }
                                    ].map((c, i) => (
                                        <div key={i} className="border-2 border-dashed border-gray-100 rounded-2xl p-4 bg-orange-50/30">
                                            <p className="text-orange-600 font-black text-lg mb-1">{c.title}</p>
                                            <p className="text-sm font-bold text-gray-700 mb-3">{c.desc}</p>
                                            <div className="bg-white px-3 py-2 rounded-xl text-center font-black tracking-widest border border-gray-100 text-gray-900">
                                                {c.code}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-8 text-center">
                                    <Link to="/coupons" className="text-orange-600 font-bold hover:underline">View All Coupons & Offers</Link>
                                </div>
                            </div>
                        )}

                        {activeTab === 'giftcards' && (
                            <div className="animate-in fade-in duration-300">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <Gift className="text-orange-600" /> My Gift Cards
                                </h2>
                                <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-3xl text-white mb-6">
                                    <div className="flex justify-between items-start mb-10">
                                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Balance</p>
                                        <Gift size={20} className="text-orange-500" />
                                    </div>
                                    <p className="text-3xl font-black mb-1">₹500.00</p>
                                    <p className="text-xs font-mono opacity-50 tracking-widest">SS-GIFT-****-****</p>
                                </div>
                                <div className="text-center">
                                    <Link to="/gift-cards" className="text-orange-600 font-bold hover:underline">Manage Gift Cards</Link>
                                </div>
                            </div>
                        )}

                        {activeTab === 'addresses' && (
                            <div className="animate-in fade-in duration-300">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <MapPin className="text-orange-600" /> My Saved Addresses
                                </h2>
                                <div className="space-y-4">
                                    <div className="p-5 border-2 border-orange-500 bg-orange-50/50 rounded-2xl relative">
                                        <span className="absolute top-4 right-4 px-2 py-0.5 bg-orange-600 text-white text-[10px] font-black rounded uppercase">Default</span>
                                        <p className="font-bold text-gray-900 mb-1">Maneesha R</p>
                                        <p className="text-sm text-gray-500">123 Tech Park Road, Block B, Whitefield, Bangalore, KA - 560100</p>
                                    </div>
                                    <div className="p-5 border border-gray-100 rounded-2xl hover:border-orange-200 transition-colors">
                                        <p className="font-bold text-gray-900 mb-1">Office</p>
                                        <p className="text-sm text-gray-500">Global Tech Village, RR Nagar, Bangalore, KA - 560098</p>
                                    </div>
                                </div>
                                <div className="mt-8 text-center">
                                    <Link to="/addresses" className="text-orange-600 font-bold hover:underline">Manage All Addresses</Link>
                                </div>
                            </div>
                        )}

                        {activeTab === 'notifications' && (
                            <div className="animate-in fade-in duration-300">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <Bell className="text-orange-600" /> Recent Notifications
                                </h2>
                                <div className="space-y-4">
                                    {[
                                        { title: 'Welcome to SmartStock!', desc: 'Explore our fresh categories today.', type: 'info' },
                                        { title: 'Order Update #ORD-987', desc: 'Your order is out for delivery.', type: 'success' }
                                    ].map((n, i) => (
                                        <div key={i} className="p-4 border border-gray-100 rounded-2xl flex gap-4 hover:bg-gray-50 transition-colors">
                                            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                                <Bell size={18} className="text-gray-400" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900 text-sm mb-0.5">{n.title}</p>
                                                <p className="text-xs text-gray-500">{n.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-8 text-center">
                                    <Link to="/notifications" className="text-orange-600 font-bold hover:underline">View All Notifications</Link>
                                </div>
                            </div>
                        )}

                        {activeTab !== 'orders' && activeTab !== 'coupons' && activeTab !== 'addresses' && activeTab !== 'giftcards' && activeTab !== 'notifications' && (
                            <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 animate-in fade-in mt-20">
                                <Package size={64} className="opacity-20 mb-4" />
                                <h3 className="text-xl font-bold text-gray-700 mb-2">No data available</h3>
                                <p className="max-w-xs">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} functionality is currently a mock for the frontend showcase.</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}
