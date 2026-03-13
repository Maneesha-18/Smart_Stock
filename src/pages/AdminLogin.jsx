import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, User, ArrowRight, ShieldCheck, ChevronLeft } from 'lucide-react';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // In a real app, verify credentials. Here we just redirect.
        navigate('/admin');
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 dark:bg-gray-950 transition-colors duration-300">
            <Link to="/home" className="absolute top-8 left-8 flex items-center gap-2 text-gray-500 font-bold hover:text-orange-600 transition-colors">
                <ChevronLeft size={20} /> Back to Store
            </Link>

            <div className="w-full max-w-md">
                <div className="text-center mb-10">
                    <div className="w-20 h-20 bg-orange-600 rounded-3xl flex items-center justify-center font-black text-4xl text-white italic mx-auto mb-6 shadow-2xl shadow-orange-600/30">S</div>
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white">Admin Central</h1>
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-[0.2em] mt-2">SmartStock Enterprise</p>
                </div>

                <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200/50 border border-gray-100 p-8 md:p-10 dark:bg-gray-900 dark:border-gray-800 dark:shadow-none">
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Email Address</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@smartstock.com"
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-orange-500 dark:bg-gray-800 dark:text-white"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Secret Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-orange-500 dark:bg-gray-800 dark:text-white"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-orange-600 text-white py-5 rounded-3xl font-black text-lg hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/20 active:scale-95 flex items-center justify-center gap-3"
                        >
                            Authorize Access <ArrowRight size={22} />
                        </button>
                    </form>

                    <div className="mt-8 flex items-center justify-center gap-2 text-green-600 bg-green-50 py-3 rounded-2xl dark:bg-green-900/10">
                        <ShieldCheck size={18} />
                        <span className="text-xs font-black uppercase tracking-widest">Secure Admin Session</span>
                    </div>
                </div>

                <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-8">
                    Protected by SmartStock Enterprise Security Systems
                </p>
            </div>
        </div>
    );
}
