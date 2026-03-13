import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, UserCircle, ArrowLeft, LogOut, ShieldCheck, MapPin, CreditCard, Save, X, Edit3 } from 'lucide-react';

export default function Profile({ user, setUser }) {
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        gender: user?.gender || '',
        email: user?.email || '',
        phone: user?.phone || ''
    });

    const handleLogout = () => {
        setUser(null);
        navigate('/login');
    };

    const handleSave = () => {
        setUser({
            ...user,
            ...formData,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=ea580c&color=fff`
        });
        setIsEditing(false);
    };

    const handleCancel = () => {
        setFormData({
            name: user?.name || '',
            gender: user?.gender || '',
            email: user?.email || '',
            phone: user?.phone || ''
        });
        setIsEditing(false);
    };

    if (!user) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center p-4 py-20">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 dark:bg-gray-800">
                    <User size={32} className="text-gray-400" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Please Login</h2>
                <p className="text-gray-500 mb-6 dark:text-gray-400">You need to be logged in to view your profile.</p>
                <button 
                    onClick={() => navigate('/login')}
                    className="bg-orange-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-700 transition-colors"
                >
                    Login Now
                </button>
            </div>
        );
    }

    return (
        <div className="flex-1 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
                
                {/* Header Section */}
                <div className="flex items-center justify-between mb-8">
                    <button 
                        onClick={() => navigate(-1)}
                        className="p-2 hover:bg-white rounded-full transition-colors dark:hover:bg-gray-800"
                    >
                        <ArrowLeft size={24} className="text-gray-600 dark:text-gray-400" />
                    </button>
                    <h1 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
                        {isEditing ? 'Edit Profile' : 'My Profile'}
                    </h1>
                    <div className="flex items-center gap-4">
                        {!isEditing && (
                            <button 
                                onClick={handleLogout}
                                className="flex items-center gap-2 text-red-500 font-bold text-sm hover:underline"
                            >
                                <LogOut size={18} /> Logout
                            </button>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Left Panel - Profile Card */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100 text-center dark:bg-gray-900 dark:border-gray-800 dark:shadow-none">
                            <div className="relative inline-block mb-4">
                                <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-orange-50 p-1 dark:border-orange-900/20">
                                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover rounded-xl" />
                                </div>
                                <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-white flex items-center justify-center dark:border-gray-900">
                                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                </div>
                            </div>
                            <h2 className="text-xl font-black text-gray-900 dark:text-white">{user.name}</h2>
                            <p className="text-gray-500 text-sm font-bold dark:text-gray-400 flex items-center justify-center gap-1 mt-1">
                                <ShieldCheck size={14} className="text-orange-600" /> Verified Member
                            </p>
                            
                            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 space-y-3">
                                <div className="flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
                                    <span>Member Since</span>
                                    <span className="text-gray-600 dark:text-gray-300">Mar 2024</span>
                                </div>
                                <div className="flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
                                    <span>Reward Points</span>
                                    <span className="text-orange-600">450 pts</span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        {!isEditing && (
                            <div className="bg-white rounded-2xl p-4 border border-gray-100 dark:bg-gray-900 dark:border-gray-800 space-y-1">
                                <button className="w-full flex items-center gap-3 p-3 text-sm font-bold text-gray-700 rounded-xl hover:bg-gray-50 transition-colors dark:text-gray-300 dark:hover:bg-gray-800">
                                    <MapPin size={18} className="text-gray-400" /> Saved Addresses
                                </button>
                                <button className="w-full flex items-center gap-3 p-3 text-sm font-bold text-gray-700 rounded-xl hover:bg-gray-50 transition-colors dark:text-gray-300 dark:hover:bg-gray-800">
                                    <CreditCard size={18} className="text-gray-400" /> Payment Methods
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Right Panel - User Details Form/Info */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden dark:bg-gray-900 dark:border-gray-800 dark:shadow-none">
                            <div className="p-6 border-b border-gray-50 bg-gray-50/50 dark:bg-gray-800/30 dark:border-gray-800 flex justify-between items-center">
                                <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest dark:text-white">
                                    {isEditing ? 'Edit Details' : 'Account Information'}
                                </h3>
                                {isEditing && (
                                    <button 
                                        onClick={handleCancel}
                                        className="text-gray-400 hover:text-gray-600"
                                    >
                                        <X size={20} />
                                    </button>
                                )}
                            </div>
                            
                            <div className="p-8 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Full Name</label>
                                        <div className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${isEditing ? 'bg-white border-orange-200 ring-4 ring-orange-500/5' : 'bg-gray-50 border-gray-100' } dark:bg-gray-800 dark:border-gray-700`}>
                                            <User size={20} className="text-orange-600" />
                                            {isEditing ? (
                                                <input 
                                                    type="text"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                                    className="w-full bg-transparent font-bold text-gray-900 dark:text-gray-200 focus:outline-none"
                                                    placeholder="Enter name"
                                                />
                                            ) : (
                                                <span className="font-bold text-gray-900 dark:text-gray-200">{user.name}</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Gender</label>
                                        <div className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${isEditing ? 'bg-white border-orange-200 ring-4 ring-orange-500/5' : 'bg-gray-50 border-gray-100' } dark:bg-gray-800 dark:border-gray-700`}>
                                            <UserCircle size={20} className="text-orange-600" />
                                            {isEditing ? (
                                                <select 
                                                    value={formData.gender}
                                                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                                                    className="w-full bg-transparent font-bold text-gray-900 dark:text-gray-200 focus:outline-none cursor-pointer"
                                                >
                                                    <option value="">Select Gender</option>
                                                    <option value="Male">Male</option>
                                                    <option value="Female">Female</option>
                                                    <option value="Other">Other</option>
                                                </select>
                                            ) : (
                                                <span className="font-bold text-gray-900 dark:text-gray-200">{user.gender || 'Not Specified'}</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Email Address</label>
                                        <div className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${isEditing ? 'bg-white border-orange-200 ring-4 ring-orange-500/5' : 'bg-gray-50 border-gray-100' } dark:bg-gray-800 dark:border-gray-700`}>
                                            <Mail size={20} className="text-orange-600" />
                                            {isEditing ? (
                                                <input 
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                                    className="w-full bg-transparent font-bold text-gray-900 dark:text-gray-200 focus:outline-none"
                                                    placeholder="Enter email"
                                                />
                                            ) : (
                                                <span className="font-bold text-gray-900 dark:text-gray-200">{user.email || 'Click to add'}</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Mobile Number</label>
                                        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100 dark:bg-gray-800 dark:border-gray-700 opacity-60 cursor-not-allowed">
                                            <Phone size={20} className="text-orange-600" />
                                            <span className="font-bold text-gray-900 dark:text-gray-200">+91 {user.phone}</span>
                                        </div>
                                        {isEditing && <p className="text-[10px] text-gray-400 pl-1">Phone number cannot be changed.</p>}
                                    </div>
                                </div>
                                
                                <div className="pt-6 flex flex-col md:flex-row gap-4">
                                    {isEditing ? (
                                        <>
                                            <button 
                                                onClick={handleSave}
                                                className="flex-1 bg-orange-600 text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20 active:scale-95 flex items-center justify-center gap-2"
                                            >
                                                <Save size={18} /> Save Profile Changes
                                            </button>
                                            <button 
                                                onClick={handleCancel}
                                                className="md:px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest border-2 border-gray-100 text-gray-400 hover:bg-gray-50 transition-all dark:border-gray-800 dark:hover:bg-gray-800"
                                            >
                                                Cancel
                                            </button>
                                        </>
                                    ) : (
                                        <button 
                                            onClick={() => setIsEditing(true)}
                                            className="w-full md:w-auto bg-gray-900 text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-black transition-all shadow-lg active:scale-95 dark:bg-orange-600 dark:hover:bg-orange-700 flex items-center justify-center gap-2"
                                        >
                                            <Edit3 size={18} /> Edit Profile Information
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Recent Activity Placeholder */}
                        <div className="bg-orange-50 rounded-3xl p-6 border border-orange-100 flex items-center justify-between dark:bg-orange-900/10 dark:border-orange-900/20">
                            <div>
                                <h4 className="text-orange-900 font-black text-sm uppercase tracking-tight dark:text-orange-500">Fast Delivery Guaranteed</h4>
                                <p className="text-orange-700 text-xs font-bold dark:text-orange-400/80">Your last 3 orders reached in under 15 mins!</p>
                            </div>
                            <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-orange-600/30">
                                <ShieldCheck size={24} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
