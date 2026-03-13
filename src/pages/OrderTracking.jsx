import React, { useEffect, useState } from 'react';
import { Package, Truck, CheckCircle2, Clock, MapPin, ChevronLeft, AlertCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function OrderTracking() {
    const { orderId } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                setLoading(true);
                const { data, error } = await supabase
                    .from('orders')
                    .select('*, order_items(*)')
                    .eq('order_number', orderId)
                    .single();

                if (error) throw error;
                setOrder(data);
            } catch (err) {
                console.error('Error fetching order:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (orderId) fetchOrder();
    }, [orderId]);

    const getStages = (status) => {
        const allStages = [
            { title: 'Order Confirmed', time: 'Just now', key: 'Order Confirmed', icon: CheckCircle2 },
            { title: 'Preparing Order', time: 'In Progress', key: 'Preparing', icon: Clock },
            { title: 'Out for Delivery', time: 'Pending', key: 'Out for Delivery', icon: Truck },
            { title: 'Delivered', time: 'Pending', key: 'Delivered', icon: Package },
        ];

        let activeIndex = 0;
        if (status === 'Preparing') activeIndex = 1;
        if (status === 'Out for Delivery') activeIndex = 2;
        if (status === 'Delivered') activeIndex = 3;

        return allStages.map((stage, index) => ({
            ...stage,
            status: index < activeIndex ? 'completed' : index === activeIndex ? 'current' : 'upcoming'
        }));
    };

    if (loading) return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center dark:bg-gray-950">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
        </div>
    );

    if (error || !order) return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 dark:bg-gray-950">
            <AlertCircle size={48} className="text-red-500 mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Order Not Found</h1>
            <p className="text-gray-500 mt-2">We couldn't find order #{orderId}</p>
            <Link to="/home" className="mt-6 bg-orange-600 text-white px-6 py-2 rounded-xl font-bold">Back to Home</Link>
        </div>
    );

    const stages = getStages(order.status);

    return (
        <div className="min-h-screen bg-gray-50 pb-20 dark:bg-gray-950 transition-colors duration-300">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                <Link to="/home" className="inline-flex items-center text-sm font-bold text-orange-600 mb-6 hover:underline dark:text-orange-400">
                    <ChevronLeft size={16} /> Back to Home
                </Link>

                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden dark:bg-gray-900 dark:border-gray-800">
                    <div className="p-6 md:p-8 border-b border-gray-100 dark:border-gray-800 bg-orange-50/30 dark:bg-orange-950/10">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Track Order</p>
                                <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">#{orderId}</h1>
                            </div>
                            <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-2xl shadow-sm border border-gray-50 dark:bg-gray-800 dark:border-gray-700">
                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 dark:bg-green-900/30">
                                    <Clock size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase">Estimated Delivery</p>
                                    <p className="text-sm font-bold text-gray-900 dark:text-white">10:55 AM - 11:05 AM</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 md:p-10">
                        <div className="relative">
                            {/* Timeline Line */}
                            <div className="absolute left-6 top-8 bottom-8 w-1 bg-gray-100 dark:bg-gray-800"></div>

                            <div className="space-y-12">
                                {stages.map((stage, index) => {
                                    const Icon = stage.icon;
                                    return (
                                        <div key={index} className="relative flex items-start gap-8 group">
                                            <div className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center border-4 border-white transition-all shadow-md dark:border-gray-900 ${stage.status === 'completed' ? 'bg-green-600 text-white' :
                                                    stage.status === 'current' ? 'bg-orange-600 text-white animate-bounce shadow-orange-200 dark:shadow-none' :
                                                        'bg-gray-100 text-gray-400 dark:bg-gray-800'
                                                }`}>
                                                <Icon size={20} />
                                            </div>

                                            <div className="flex-1 pt-1">
                                                <h3 className={`text-lg font-bold ${stage.status === 'upcoming' ? 'text-gray-400 dark:text-gray-600' : 'text-gray-900 dark:text-white'
                                                    }`}>
                                                    {stage.title}
                                                </h3>
                                                <p className={`text-sm ${stage.status === 'current' ? 'text-orange-600 font-bold dark:text-orange-400' : 'text-gray-500 dark:text-gray-400'
                                                    }`}>
                                                    {stage.time}
                                                </p>

                                                {stage.status === 'current' && (
                                                    <div className="mt-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center gap-3 dark:bg-gray-800 dark:border-gray-700">
                                                        <MapPin size={18} className="text-orange-500" />
                                                        <p className="text-sm text-gray-600 dark:text-gray-400">Your delivery partner <span className="font-bold text-gray-900 dark:text-white">Amit Kumar</span> is on the way.</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="p-6 md:p-8 bg-gray-50 border-t border-gray-100 dark:bg-gray-800 dark:border-gray-700 flex flex-col md:flex-row gap-6 md:items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm p-1 flex items-center justify-center dark:bg-gray-900">
                                <img src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-contain" alt="" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400">Delivering to</p>
                                <p className="text-sm font-bold text-gray-900 dark:text-white truncate max-w-[200px]">{order.address}</p>
                            </div>
                        </div>
                        <button className="bg-white border border-gray-200 px-6 py-2.5 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-300">
                            Need Help?
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
