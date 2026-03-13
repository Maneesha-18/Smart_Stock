import React, { useState, useEffect } from 'react';
import { Bell, ArrowLeft, Trash2, CheckCircle, Clock, ShoppingBag, Info, AlertCircle, Loader2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Notifications({ user }) {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (user?.phone) {
            fetchNotifications();
        } else {
            setLoading(false);
        }
    }, [user]);

    const fetchNotifications = async () => {
        try {
            setLoading(true);
            const { data, error: fetchError } = await supabase
                .from('user_notifications')
                .select('*')
                .eq('user_phone', user.phone)
                .order('created_at', { ascending: false });

            if (fetchError) throw fetchError;
            setNotifications(data || []);
        } catch (err) {
            console.error('Error fetching notifications:', err);
            setError('Failed to load notifications');
        } finally {
            setLoading(false);
        }
    };

    const markAsRead = async (id) => {
        try {
            const { error: updateError } = await supabase
                .from('user_notifications')
                .update({ is_read: true })
                .eq('id', id);
            
            if (updateError) throw updateError;
            
            setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
        } catch (err) {
            console.error('Error marking as read:', err);
        }
    };

    const deleteNotification = async (id) => {
        try {
            const { error: deleteError } = await supabase
                .from('user_notifications')
                .delete()
                .eq('id', id);
            
            if (deleteError) throw deleteError;
            
            setNotifications(prev => prev.filter(n => n.id !== id));
        } catch (err) {
            console.error('Error deleting notification:', err);
        }
    };

    const clearAll = async () => {
        if (!window.confirm('Clear all notifications?')) return;
        try {
            const { error: deleteError } = await supabase
                .from('user_notifications')
                .delete()
                .eq('user_phone', user.phone);
            
            if (deleteError) throw deleteError;
            
            setNotifications([]);
        } catch (err) {
            console.error('Error clearing notifications:', err);
        }
    };

    const getIcon = (type) => {
        switch (type) {
            case 'order': return <ShoppingBag className="text-orange-600" size={20} />;
            case 'success': return <CheckCircle className="text-green-600" size={20} />;
            case 'warning': return <AlertCircle className="text-yellow-600" size={20} />;
            default: return <Info className="text-blue-600" size={20} />;
        }
    };

    if (loading && notifications.length === 0) {
        return (
            <div className="flex-1 flex items-center justify-center min-h-[60vh]">
                <Loader2 className="w-10 h-10 text-orange-600 animate-spin" />
            </div>
        );
    }

    return (
        <div className="flex-1 bg-gray-50 pb-20 dark:bg-gray-950 min-h-screen">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link to="/home" className="p-2 hover:bg-white rounded-full transition-colors dark:hover:bg-gray-900">
                            <ArrowLeft className="text-gray-600 dark:text-gray-400" size={24} />
                        </Link>
                        <div>
                            <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Notifications</h1>
                            <p className="text-gray-500 text-sm font-medium">Keep track of your orders and updates</p>
                        </div>
                    </div>
                    {notifications.length > 0 && (
                        <button 
                            onClick={clearAll}
                            className="text-gray-400 hover:text-red-500 transition-colors p-2"
                            title="Clear All"
                        >
                            <Trash2 size={24} />
                        </button>
                    )}
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl font-bold flex items-center justify-between">
                        <div className="flex items-center gap-2"><Info size={18} /> {error}</div>
                        <button onClick={() => setError(null)}><X size={18}/></button>
                    </div>
                )}

                <div className="space-y-4">
                    {notifications.map((notif) => (
                        <div 
                            key={notif.id} 
                            onClick={() => !notif.is_read && markAsRead(notif.id)}
                            className={`bg-white rounded-[2rem] p-6 border-2 transition-all hover:shadow-lg dark:bg-gray-900 group cursor-pointer ${
                                !notif.is_read 
                                ? 'border-orange-500/30 bg-orange-50/10 dark:border-orange-500/20' 
                                : 'border-gray-100 dark:border-gray-800'
                            }`}
                        >
                            <div className="flex gap-4">
                                <div className={`w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center ${
                                    notif.type === 'order' ? 'bg-orange-100' :
                                    notif.type === 'success' ? 'bg-green-100' :
                                    notif.type === 'warning' ? 'bg-yellow-100' :
                                    'bg-blue-100'
                                } dark:bg-opacity-10`}>
                                    {getIcon(notif.type)}
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className={`font-black tracking-tight ${!notif.is_read ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                                            {notif.title}
                                        </h3>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1">
                                                <Clock size={12}/>
                                                {new Date(notif.created_at).toLocaleDateString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                            <button 
                                                onClick={(e) => { e.stopPropagation(); deleteNotification(notif.id); }}
                                                className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-500 transition-all text-gray-400"
                                            >
                                                <X size={16}/>
                                            </button>
                                        </div>
                                    </div>
                                    <p className={`text-sm leading-relaxed ${!notif.is_read ? 'text-gray-700 dark:text-gray-300 font-medium' : 'text-gray-500 dark:text-gray-500'}`}>
                                        {notif.message}
                                    </p>
                                    {!notif.is_read && (
                                        <div className="mt-4 flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-orange-600 animate-pulse"></div>
                                            <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest">New Update</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    {notifications.length === 0 && (
                        <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-20 text-center dark:bg-gray-900 dark:border-gray-800">
                            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8 dark:bg-gray-800">
                                <Bell className="text-gray-300" size={48} />
                            </div>
                            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-3">All Caught Up!</h2>
                            <p className="text-gray-500 mb-10 font-medium max-w-sm mx-auto">No new notifications at the moment. We'll alert you when there's an update on your orders or account.</p>
                            <Link 
                                to="/home"
                                className="px-10 py-4 bg-orange-600 text-white font-black rounded-2xl shadow-xl shadow-orange-100 dark:shadow-none hover:bg-orange-700 transition-all inline-block"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
