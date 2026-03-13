import React, { useState, useEffect } from 'react';
import { Package, ChevronRight, Clock, MapPin, ShoppingBag, ArrowLeft, RefreshCw, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function MyOrders({ user }) {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (user?.phone) {
            fetchOrders();
        } else {
            setLoading(false);
        }
    }, [user]);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError(null);
            
            // Fetch orders for this customer phone
            const { data, error: fetchError } = await supabase
                .from('orders')
                .select(`
                    *,
                    order_items (*)
                `)
                .eq('customer_phone', user.phone)
                .order('created_at', { ascending: false });

            if (fetchError) throw fetchError;
            setOrders(data || []);
        } catch (err) {
            console.error('Error fetching orders:', err);
            setError('Failed to load orders. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex-1 flex items-center justify-center min-h-[60vh]">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
                    <p className="text-gray-500 font-medium">Fetching your orders...</p>
                </div>
            </div>
        );
    }

    // Separate orders into Current and Previous
    const currentOrders = orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled');
    const previousOrders = orders.filter(o => o.status === 'Delivered' || o.status === 'Cancelled');

    return (
        <div className="flex-1 bg-gray-50 pb-20 dark:bg-gray-950 min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link to="/home" className="p-2 hover:bg-white rounded-full transition-colors dark:hover:bg-gray-900">
                            <ArrowLeft className="text-gray-600 dark:text-gray-400" size={24} />
                        </Link>
                        <div>
                            <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">My Orders</h1>
                            <p className="text-gray-500 text-sm font-medium">Track and view your order history</p>
                        </div>
                    </div>
                    <button 
                        onClick={fetchOrders}
                        className="p-2 text-orange-600 hover:bg-orange-50 rounded-full transition-colors dark:hover:bg-orange-900/20"
                        title="Refresh Orders"
                    >
                        <RefreshCw size={20} />
                    </button>
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-center gap-3 mb-6 dark:bg-red-900/10 dark:border-red-900/20">
                        <AlertCircle className="text-red-600" size={20} />
                        <p className="text-red-700 text-sm font-bold dark:text-red-400">{error}</p>
                    </div>
                )}

                {orders.length === 0 ? (
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-12 text-center dark:bg-gray-900 dark:border-gray-800">
                        <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6 dark:bg-orange-950/20">
                            <ShoppingBag className="text-orange-600" size={40} />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No orders found</h2>
                        <p className="text-gray-500 mb-8 max-w-xs mx-auto">Looks like you haven't placed any orders yet. Start shopping to fill this up!</p>
                        <Link 
                            to="/home" 
                            className="inline-flex items-center gap-2 px-8 py-3 bg-orange-600 text-white font-bold rounded-2xl hover:bg-orange-700 transition-all shadow-lg shadow-orange-100 dark:shadow-none"
                        >
                            Explore Products
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-10">
                        
                        {/* Current Orders Section */}
                        {currentOrders.length > 0 && (
                            <section>
                                <div className="flex items-center gap-2 mb-4 px-1">
                                    <Clock className="text-orange-600" size={20} />
                                    <h2 className="text-xl font-extrabold text-gray-900 dark:text-white uppercase tracking-wider text-sm">Active Orders</h2>
                                </div>
                                <div className="space-y-4">
                                    {currentOrders.map(order => (
                                        <OrderCard key={order.id} order={order} />
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Previous Orders Section */}
                        {previousOrders.length > 0 && (
                            <section>
                                <div className="flex items-center gap-2 mb-4 px-1">
                                    <Package className="text-gray-400" size={20} />
                                    <h2 className="text-xl font-extrabold text-gray-900 dark:text-white uppercase tracking-wider text-sm">Previous Orders</h2>
                                </div>
                                <div className="space-y-4">
                                    {previousOrders.map(order => (
                                        <OrderCard key={order.id} order={order} />
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

function OrderCard({ order }) {
    const navigate = useNavigate();
    const date = new Date(order.created_at).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'delivered': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            case 'cancelled': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            case 'shipped': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            default: return 'bg-orange-100 text-orange-700 dark:bg-orange-950/30 dark:text-orange-400';
        }
    };

    return (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow dark:bg-gray-900 dark:border-gray-800">
            <div className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center dark:bg-gray-800">
                            <ShoppingBag className="text-gray-400" size={24} />
                        </div>
                        <div>
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Order ID</p>
                            <p className="font-bold text-gray-900 dark:text-white">#{order.order_number}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right sm:block hidden">
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Date</p>
                            <p className="font-bold text-gray-900 dark:text-white">{date}</p>
                        </div>
                        <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${getStatusColor(order.status)}`}>
                            {order.status}
                        </span>
                    </div>
                </div>

                <div className="space-y-4">
                    {order.order_items?.slice(0, 2).map((item, idx) => (
                        <div key={item.id} className="flex items-center justify-between py-1">
                            <div className="flex items-center gap-3">
                                <span className="w-6 h-6 bg-gray-50 flex items-center justify-center rounded text-xs font-bold text-gray-500 dark:bg-gray-800">
                                    {item.quantity}x
                                </span>
                                <p className="text-sm font-bold text-gray-700 dark:text-gray-300">{item.product_name}</p>
                            </div>
                            <p className="text-sm font-black text-gray-900 dark:text-white">₹{item.price * item.quantity}</p>
                        </div>
                    ))}
                    {order.order_items?.length > 2 && (
                        <p className="text-xs font-bold text-orange-600">+ {order.order_items.length - 2} more items</p>
                    )}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-50 dark:border-gray-800 flex items-center justify-between">
                    <div>
                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Total Amount</p>
                        <p className="text-xl font-black text-orange-600">₹{order.total_amount}</p>
                    </div>
                    <button 
                        onClick={() => navigate(`/track/${order.order_number}`)}
                        className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-bold rounded-2xl hover:bg-black transition-all text-sm dark:bg-orange-600 dark:hover:bg-orange-700"
                    >
                        View Status <ChevronRight size={16} />
                    </button>
                </div>
            </div>
            
            {/* Quick Address Bar */}
            <div className="bg-gray-50 px-6 py-3 flex items-center gap-3 text-xs font-medium text-gray-500 dark:bg-gray-800/50">
                <MapPin size={14} className="text-gray-400" />
                <span className="truncate">{order.address}</span>
            </div>
        </div>
    );
}
