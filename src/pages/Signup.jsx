import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Phone, Mail, ArrowRight } from 'lucide-react';

export default function Signup() {
    const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
    const navigate = useNavigate();

    const handleSignup = (e) => {
        e.preventDefault();
        if (formData.phone.length === 10 && formData.name.trim() !== '') {
            navigate('/otp', { state: { phone: formData.phone } });
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'phone') {
            setFormData(prev => ({ ...prev, [name]: value.replace(/\\D/g, '') }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const isValid = formData.phone.length === 10 && formData.name.trim().length > 2;

    return (
        <div className="flex-1 flex items-center justify-center p-4 py-12 md:py-24 bg-gray-50">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                <div className="px-8 pt-10 pb-6 text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Create Account</h2>
                    <p className="text-gray-500">Join SmartStock Enterprise today</p>
                </div>

                <div className="px-8 pb-10">
                    <form onSubmit={handleSignup} className="space-y-5">
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                                Full Name
                            </label>
                            <div className="relative">
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="block w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium text-gray-900"
                                    placeholder="Enter your name"
                                />
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-gray-400" />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                                Email Address (Optional)
                            </label>
                            <div className="relative">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="block w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium text-gray-900"
                                    placeholder="name@example.com"
                                />
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-gray-400" />
                                </div>
                            </div>
                        </div>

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
                                    name="phone"
                                    type="tel"
                                    maxLength="10"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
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
                            disabled={!isValid}
                            className={`w-full flex items-center justify-center gap-2 py-4 px-4 rounded-xl font-bold text-lg transition-all shadow-sm mt-2 ${isValid
                                ? 'bg-orange-600 hover:bg-orange-700 text-white shadow-orange-600/20 hover:shadow-lg hover:-translate-y-0.5'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            Verify Number <ArrowRight size={20} className={isValid ? 'animate-pulse' : ''} />
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm">
                        <p className="text-gray-600">
                            Already have an account?{' '}
                            <Link to="/login" className="font-bold text-orange-600 hover:text-orange-700 hover:underline">
                                Login here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
