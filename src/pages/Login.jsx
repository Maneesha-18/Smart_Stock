import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';

export default function Login() {
    const [phone, setPhone] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (phone.length === 10) {
            // For mock purposes, just route to OTP
            navigate('/otp', { state: { phone } });
        }
    };

    return (
        <div className="flex-1 flex items-center justify-center p-4 py-12 md:py-24 bg-gray-50">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                <div className="px-8 pt-10 pb-6 text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Welcome Back</h2>
                    <p className="text-gray-500">Login to access your SmartStock account</p>
                </div>

                <div className="px-8 pb-10">
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                                Mobile Number
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none border-r border-gray-200 pr-3">
                                    <span className="text-gray-500 font-semibold">+91</span>
                                </div>
                                <input
                                    id="phone"
                                    type="tel"
                                    maxLength="10"
                                    required
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                                    className="block w-full pl-16 pr-4 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium text-lg tracking-wider"
                                    placeholder="Enter 10 digit number"
                                />
                                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                    <Phone className="h-5 w-5 text-gray-400" />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={phone.length !== 10}
                            className={`w-full flex items-center justify-center gap-2 py-4 px-4 rounded-xl font-bold text-lg transition-all shadow-sm ${phone.length === 10
                                ? 'bg-orange-600 hover:bg-orange-700 text-white shadow-orange-600/20 hover:shadow-lg hover:-translate-y-0.5'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            Get OTP <ArrowRight size={20} className={phone.length === 10 ? 'animate-pulse' : ''} />
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm">
                        <p className="text-gray-500 mb-4">
                            By continuing, you agree to our{' '}
                            <a href="#" className="font-semibold text-orange-600 hover:underline">Terms of Service</a> &{' '}
                            <a href="#" className="font-semibold text-orange-600 hover:underline">Privacy Policy</a>
                        </p>
                        <p className="text-gray-600">
                            New to SmartStock?{' '}
                            <Link to="/signup" className="font-bold text-orange-600 hover:text-orange-700 hover:underline">
                                Create an account
                            </Link>
                        </p>
                        <div className="mt-6 pt-6 border-t border-gray-100">
                            <Link to="/admin/login" className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-orange-600 transition-colors uppercase tracking-widest">
                                <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                                Admin Access
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
