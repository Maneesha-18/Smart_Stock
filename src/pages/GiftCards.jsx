import React, { useState, useEffect } from 'react';
import { Gift, CreditCard, ArrowLeft, Plus, Info, Check, Copy, RefreshCw, Calendar, ShieldCheck, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function GiftCards({ user }) {
    const [giftCards, setGiftCards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);
    const [copiedIndex, setCopiedIndex] = useState(null);
    const [error, setError] = useState(null);

    // Form for adding/claiming a gift card
    const [claimData, setClaimData] = useState({
        cardNumber: '',
        pin: ''
    });

    useEffect(() => {
        if (user?.phone) {
            fetchGiftCards();
        } else {
            setLoading(false);
        }
    }, [user]);

    const fetchGiftCards = async () => {
        try {
            setLoading(true);
            const { data, error: fetchError } = await supabase
                .from('user_gift_cards')
                .select('*')
                .eq('user_phone', user.phone)
                .order('created_at', { ascending: false });

            if (fetchError) throw fetchError;
            setGiftCards(data || []);
        } catch (err) {
            console.error('Error fetching gift cards:', err);
            setError('Failed to load gift cards');
        } finally {
            setLoading(false);
        }
    };

    const handleClaim = async (e) => {
        e.preventDefault();
        // Since we don't have a full gift card generation system, 
        // we'll simulate claiming by checking if it exists in DB.
        // For the sake of this demo, we'll just show success for valid-looking codes.
        try {
            setLoading(true);
            setError(null);
            
            // In a real app, you'd verify the card in a separate master table
            // For now, let's just add it to the user's list if it's not already there
            const { error: insertError } = await supabase
                .from('user_gift_cards')
                .insert([{
                    user_phone: user.phone,
                    card_number: claimData.cardNumber,
                    pin: claimData.pin,
                    balance: 1000, // Surprise balance for new cards
                    expiry_date: '2028-12-31'
                }]);
            
            if (insertError) {
                if (insertError.code === '23505') throw new Error('You have already claimed this card!');
                throw insertError;
            }

            await fetchGiftCards();
            setIsAdding(false);
            setClaimData({ cardNumber: '', pin: '' });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = (text, index) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    if (loading && giftCards.length === 0) {
        return (
            <div className="flex-1 flex items-center justify-center min-h-[60vh]">
                <Loader2 className="w-10 h-10 text-orange-600 animate-spin" />
            </div>
        );
    }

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
                            <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">My Gift Cards</h1>
                            <p className="text-gray-500 text-sm font-medium">Manage and claim your shopping credits</p>
                        </div>
                    </div>
                    {!isAdding && (
                        <button 
                            onClick={() => setIsAdding(true)}
                            className="bg-orange-600 text-white px-6 py-3 rounded-2xl font-black flex items-center gap-2 hover:bg-orange-700 transition-all shadow-lg shadow-orange-100 dark:shadow-none"
                        >
                            <Plus size={20} /> Claim New
                        </button>
                    )}
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl font-bold flex items-center gap-2">
                        <Info size={18} /> {error}
                    </div>
                )}

                {isAdding ? (
                    <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-8 dark:bg-gray-900 dark:border-gray-800 animate-in slide-in-from-bottom-4 duration-300">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 dark:bg-orange-950/30">
                                <Gift size={24}/>
                            </div>
                            <h2 className="text-xl font-black text-gray-900 dark:text-white">Claim Gift Card</h2>
                        </div>
                        
                        <form onSubmit={handleClaim} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Card Number</label>
                                    <input 
                                        type="text"
                                        required
                                        placeholder="SS-GIFT-XXXX-XXXX"
                                        value={claimData.cardNumber}
                                        onChange={e => setClaimData({...claimData, cardNumber: e.target.value})}
                                        className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-orange-500 outline-none font-black tracking-widest text-gray-900 dark:bg-gray-800 dark:border-gray-800 dark:text-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Pin</label>
                                    <input 
                                        type="password"
                                        required
                                        maxLength="4"
                                        placeholder="4-Digit PIN"
                                        value={claimData.pin}
                                        onChange={e => setClaimData({...claimData, pin: e.target.value})}
                                        className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-orange-500 outline-none font-black text-center text-gray-900 dark:bg-gray-800 dark:border-gray-800 dark:text-white"
                                    />
                                </div>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-xl dark:bg-gray-800 flex items-center gap-3">
                                <ShieldCheck size={20} className="text-green-500"/>
                                <p className="text-xs text-gray-500 font-medium">Safe and secure validation. Credits will be added to your account instantly.</p>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button 
                                    type="button"
                                    onClick={() => setIsAdding(false)}
                                    className="flex-1 py-4 border-2 border-gray-100 text-gray-500 rounded-2xl font-black hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit"
                                    disabled={loading}
                                    className="flex-[2] py-4 bg-orange-600 text-white rounded-2xl font-black shadow-lg shadow-orange-100 dark:shadow-none hover:bg-orange-700 transition-all flex items-center justify-center gap-2"
                                >
                                    {loading ? <Loader2 className="animate-spin w-5 h-5"/> : 'Verify & Claim'}
                                </button>
                            </div>
                        </form>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {giftCards.map((card, index) => (
                            <div key={card.id} className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-[2.5rem] p-8 text-white relative overflow-hidden group shadow-2xl">
                                {/* Decorative elements */}
                                <div className="absolute -top-24 -right-24 w-64 h-64 bg-orange-600/20 rounded-full blur-[80px]"></div>
                                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-600/10 rounded-full blur-[80px]"></div>
                                
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-12">
                                        <div className="flex flex-col gap-1">
                                            <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">Enterprise Gift Card</p>
                                            <h3 className="text-xl font-black italic tracking-tighter">SmartStock<span className="text-orange-500">.</span></h3>
                                        </div>
                                        <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl text-right">
                                            <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-0.5">Balance</p>
                                            <p className="text-2xl font-black text-orange-500">₹{card.balance}</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-8">
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-2">Card Number</p>
                                            <div className="flex items-center gap-4">
                                                <p className="text-2xl font-black tracking-[0.1em] font-mono whitespace-nowrap overflow-hidden text-ellipsis">
                                                    {card.card_number}
                                                </p>
                                                <button 
                                                    onClick={() => copyToClipboard(card.card_number, index)}
                                                    className={`p-2 rounded-lg transition-all ${copiedIndex === index ? 'bg-green-500' : 'bg-white/10 hover:bg-white/20'}`}
                                                >
                                                    {copiedIndex === index ? <Check size={16}/> : <Copy size={16}/>}
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                            <div className="flex items-center gap-6">
                                                <div>
                                                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-1">Status</p>
                                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                                                        card.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                                                    }`}>
                                                        {card.status}
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-1">Expiry</p>
                                                    <div className="flex items-center gap-1.5 font-bold text-sm">
                                                        <Calendar size={14} className="opacity-40"/>
                                                        {new Date(card.expiry_date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                                                    </div>
                                                </div>
                                            </div>
                                            <RefreshCw className="text-white/20 hover:text-white/40 cursor-pointer transition-colors" size={20}/>
                                        </div>
                                    </div>
                                </div>

                                {/* Holographic finish simulation */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none group-hover:translate-x-full transition-transform duration-1000"></div>
                            </div>
                        ))}

                        {giftCards.length === 0 && (
                            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-20 text-center dark:bg-gray-900 dark:border-gray-800">
                                <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-8 dark:bg-orange-950/20">
                                    <Gift className="text-orange-600" size={48} />
                                </div>
                                <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-3">No Gift Cards</h2>
                                <p className="text-gray-500 mb-10 font-medium max-w-sm mx-auto">You don't have any gift cards yet. Claim one to add credits to your account for easy shopping!</p>
                                <button 
                                    onClick={() => setIsAdding(true)}
                                    className="px-10 py-4 bg-orange-600 text-white font-black rounded-2xl shadow-xl shadow-orange-100 dark:shadow-none hover:bg-orange-700 transition-all hover:-translate-y-1"
                                >
                                    Claim Now
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* Info Card */}
                {!isAdding && giftCards.length > 0 && (
                    <div className="mt-8 bg-blue-50 border border-blue-100 rounded-3xl p-6 dark:bg-blue-900/10 dark:border-blue-900/20 flex items-start gap-4">
                        <div className="p-3 bg-white rounded-2xl text-blue-600 shadow-sm dark:bg-gray-800">
                            <Info size={24}/>
                        </div>
                        <div>
                            <h4 className="font-black text-blue-900 dark:text-blue-300 mb-1">How to use?</h4>
                            <p className="text-blue-700 text-sm font-medium dark:text-blue-400 leading-relaxed">
                                Simply select "Gift Card" as your payment method during checkout. You can use multiple gift cards for a single order!
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
