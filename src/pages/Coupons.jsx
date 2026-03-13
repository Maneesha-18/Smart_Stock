import React, { useState } from 'react';
import { Ticket, Copy, Check, Info, Tag, Percent, Zap, Gift, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Coupons() {
    const [copiedIndex, setCopiedIndex] = useState(null);

    const coupons = [
        {
            code: 'SAVE20',
            discount: '20% OFF',
            title: 'Mega Savings Offer',
            description: 'Get 20% off on orders above ₹100. Applicable on all categories.',
            expiry: 'Expires in 2 days',
            type: 'percentage',
            color: 'from-orange-500 to-red-600'
        },
        {
            code: 'FREESHIP',
            discount: 'FREE DELIVERY',
            title: 'Zero Shipping Fee',
            description: 'No delivery charges on your next order. Limited time offer.',
            expiry: 'Expires tomorrow',
            type: 'shipping',
            color: 'from-green-500 to-teal-600'
        },
        {
            code: 'WELCOME10',
            discount: '₹10 OFF',
            title: 'Welcome Bonus',
            description: 'Flat ₹10 discount for our new users on their first few orders.',
            expiry: 'No Expiry',
            type: 'flat',
            color: 'from-blue-500 to-indigo-600'
        },
        {
            code: 'SMART50',
            discount: '50% OFF',
            title: 'Weekend Special',
            description: 'Huge 50% discount on selected fruits and vegetables this weekend.',
            expiry: 'Expiring Soon!',
            type: 'percentage',
            color: 'from-purple-500 to-pink-600'
        }
    ];

    const copyToClipboard = (code, index) => {
        navigator.clipboard.writeText(code);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    return (
        <div className="flex-1 bg-gray-50 pb-20 dark:bg-gray-950 min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <Link to="/home" className="p-2 hover:bg-white rounded-full transition-colors dark:hover:bg-gray-900">
                        <ArrowLeft className="text-gray-600 dark:text-gray-400" size={24} />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Available Coupons</h1>
                        <p className="text-gray-500 text-sm font-medium">Use these codes at checkout for massive discounts!</p>
                    </div>
                </div>

                {/* Coupons Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {coupons.map((coupon, index) => (
                        <div 
                            key={index} 
                            className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300 dark:bg-gray-900 dark:border-gray-800"
                        >
                            <div className={`h-3 bg-gradient-to-r ${coupon.color}`}></div>
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${coupon.color} flex items-center justify-center text-white shadow-lg`}>
                                        {coupon.type === 'percentage' && <Percent size={28} />}
                                        {coupon.type === 'shipping' && <Zap size={28} />}
                                        {coupon.type === 'flat' && <Tag size={28} />}
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-800 px-3 py-1 rounded-full">
                                        {coupon.expiry}
                                    </span>
                                </div>

                                <h3 className="text-xl font-black text-gray-900 dark:text-white mb-1">{coupon.discount}</h3>
                                <p className="font-bold text-gray-800 dark:text-gray-200 mb-2">{coupon.title}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 leading-relaxed line-clamp-2">
                                    {coupon.description}
                                </p>

                                <div className="flex items-center gap-3">
                                    <div className="flex-1 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl px-4 py-3 dark:bg-gray-800 dark:border-gray-700">
                                        <p className="text-center font-black text-xl text-gray-900 dark:text-white tracking-[0.1em]">
                                            {coupon.code}
                                        </p>
                                    </div>
                                    <button 
                                        onClick={() => copyToClipboard(coupon.code, index)}
                                        className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${
                                            copiedIndex === index 
                                            ? 'bg-green-500 text-white shadow-green-100' 
                                            : 'bg-gray-900 text-white hover:bg-black shadow-gray-200 dark:bg-orange-600 dark:hover:bg-orange-700'
                                        } shadow-lg`}
                                    >
                                        {copiedIndex === index ? <Check size={24} /> : <Copy size={24} />}
                                    </button>
                                </div>
                            </div>
                            
                            {/* Decorative Cutouts */}
                            <div className="relative h-4 bg-gray-50 dark:bg-gray-950">
                                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-6 h-6 bg-gray-50 rounded-full -ml-3 dark:bg-gray-950 border-r border-gray-100 dark:border-gray-800"></div>
                                <div className="absolute top-1/2 right-0 -translate-y-1/2 w-6 h-6 bg-gray-50 rounded-full -mr-3 dark:bg-gray-950 border-l border-gray-100 dark:border-gray-800"></div>
                                <div className="border-t-2 border-dashed border-gray-100 dark:border-gray-800 w-full mt-2"></div>
                            </div>
                            
                            <div className="px-6 py-3 bg-gray-50/50 flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest dark:bg-gray-800/20">
                                <Info size={12} />
                                Terms & Conditions Apply
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Offers Section */}
                <div className="mt-12 bg-gradient-to-br from-orange-600 to-red-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-orange-100 dark:shadow-none">
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-center md:text-left">
                            <h2 className="text-3xl font-black mb-2">Refer & Earn!</h2>
                            <p className="text-orange-100 font-medium max-w-sm">
                                Invite your friends and get a <span className="font-black text-white">₹100 Gift Voucher</span> for every successful referral.
                            </p>
                        </div>
                        <button className="px-8 py-4 bg-white text-orange-600 font-black rounded-2xl shadow-xl hover:scale-105 transition-transform">
                            Invite Friends
                        </button>
                    </div>
                    
                    {/* Background decorations */}
                    <Gift className="absolute -bottom-6 -right-6 text-white/10 w-48 h-48 -rotate-12" />
                    <StarDecoration className="absolute top-4 left-4 text-white/20 animate-pulse" />
                </div>
            </div>
        </div>
    );
}

function StarDecoration({ className }) {
    return (
        <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
        </svg>
    );
}
