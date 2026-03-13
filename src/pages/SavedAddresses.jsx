import React, { useState, useEffect } from 'react';
import { MapPin, Plus, Edit2, Trash2, Home, Building, MoreVertical, Check, X, ArrowLeft, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function SavedAddresses({ user }) {
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState(null);

    // Form state
    const [formData, setFormData] = useState({
        type: 'Home',
        customer_name: '',
        address_line: '',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '',
        is_default: false
    });

    useEffect(() => {
        if (user?.phone) {
            fetchAddresses();
        } else {
            setLoading(false);
        }
    }, [user]);

    const fetchAddresses = async () => {
        try {
            setLoading(true);
            const { data, error: fetchError } = await supabase
                .from('user_addresses')
                .select('*')
                .eq('user_phone', user.phone)
                .order('created_at', { ascending: false });

            if (fetchError) throw fetchError;
            setAddresses(data || []);
        } catch (err) {
            console.error('Error fetching addresses:', err);
            setError('Failed to load addresses');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        if (addresses.length >= 10 && !editingId) {
            setError('You can only save up to 10 addresses');
            return;
        }

        try {
            setLoading(true);
            const addressData = {
                ...formData,
                user_phone: user.phone
            };

            if (editingId) {
                const { error: updateError } = await supabase
                    .from('user_addresses')
                    .update(addressData)
                    .eq('id', editingId);
                if (updateError) throw updateError;
            } else {
                const { error: insertError } = await supabase
                    .from('user_addresses')
                    .insert([addressData]);
                if (insertError) throw insertError;
            }

            await fetchAddresses();
            resetForm();
        } catch (err) {
            console.error('Error saving address:', err);
            setError('Failed to save address');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this address?')) return;
        try {
            setLoading(true);
            const { error: deleteError } = await supabase
                .from('user_addresses')
                .delete()
                .eq('id', id);
            if (deleteError) throw deleteError;
            await fetchAddresses();
        } catch (err) {
            console.error('Error deleting address:', err);
            setError('Failed to delete address');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (address) => {
        setFormData({
            type: address.type,
            customer_name: address.customer_name,
            address_line: address.address_line,
            city: address.city,
            state: address.state,
            pincode: address.pincode,
            is_default: address.is_default
        });
        setEditingId(address.id);
        setIsAdding(true);
    };

    const resetForm = () => {
        setFormData({
            type: 'Home',
            customer_name: user?.name || '',
            address_line: '',
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '',
            is_default: false
        });
        setIsAdding(false);
        setEditingId(null);
        setError(null);
    };

    if (loading && addresses.length === 0) {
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
                            <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Saved Addresses</h1>
                            <p className="text-gray-500 text-sm font-medium">Manage your delivery locations ({addresses.length}/10)</p>
                        </div>
                    </div>
                    {!isAdding && addresses.length < 10 && (
                        <button 
                            onClick={() => { resetForm(); setIsAdding(true); }}
                            className="bg-orange-600 text-white px-6 py-3 rounded-2xl font-black flex items-center gap-2 hover:bg-orange-700 transition-all shadow-lg shadow-orange-100 dark:shadow-none"
                        >
                            <Plus size={20} /> Add New
                        </button>
                    )}
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-100 text-red-600 px-6 py-4 rounded-2xl font-bold mb-6 flex justify-between items-center">
                        {error}
                        <button onClick={() => setError(null)}><X size={18}/></button>
                    </div>
                )}

                {isAdding ? (
                    <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-8 dark:bg-gray-900 dark:border-gray-800 animate-in slide-in-from-bottom-4 duration-300">
                        <h2 className="text-xl font-black text-gray-900 dark:text-white mb-8">
                            {editingId ? 'Edit Address' : 'Add New Address'}
                        </h2>
                        <form onSubmit={handleSave} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Address Type</label>
                                    <div className="flex gap-4">
                                        {['Home', 'Office', 'Other'].map(type => (
                                            <button
                                                key={type}
                                                type="button"
                                                onClick={() => setFormData({...formData, type})}
                                                className={`flex-1 py-3 rounded-xl font-bold text-sm border-2 transition-all ${
                                                    formData.type === type 
                                                    ? 'border-orange-600 bg-orange-50 text-orange-600 dark:bg-orange-950/20' 
                                                    : 'border-gray-100 text-gray-500 dark:border-gray-800'
                                                }`}
                                            >
                                                {type}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Receiver's Name</label>
                                    <input 
                                        type="text"
                                        required
                                        value={formData.customer_name}
                                        onChange={e => setFormData({...formData, customer_name: e.target.value})}
                                        className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-orange-500 outline-none font-bold text-gray-900 dark:bg-gray-800 dark:border-gray-800 dark:text-white"
                                        placeholder="Full Name"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Full Address</label>
                                <textarea 
                                    required
                                    rows="3"
                                    value={formData.address_line}
                                    onChange={e => setFormData({...formData, address_line: e.target.value})}
                                    className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-orange-500 outline-none font-bold text-gray-900 dark:bg-gray-800 dark:border-gray-800 dark:text-white"
                                    placeholder="Flat No, Wing, Apartment Name, Area, Street..."
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">City</label>
                                    <input 
                                        type="text"
                                        required
                                        value={formData.city}
                                        onChange={e => setFormData({...formData, city: e.target.value})}
                                        className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-orange-500 outline-none font-bold text-gray-900 dark:bg-gray-800 dark:border-gray-800 dark:text-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">State</label>
                                    <input 
                                        type="text"
                                        required
                                        value={formData.state}
                                        onChange={e => setFormData({...formData, state: e.target.value})}
                                        className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-orange-500 outline-none font-bold text-gray-900 dark:bg-gray-800 dark:border-gray-800 dark:text-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Pincode</label>
                                    <input 
                                        type="text"
                                        required
                                        pattern="[0-9]{6}"
                                        value={formData.pincode}
                                        onChange={e => setFormData({...formData, pincode: e.target.value})}
                                        className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-orange-500 outline-none font-bold text-gray-900 dark:bg-gray-800 dark:border-gray-800 dark:text-white"
                                        placeholder="6-digit PIN"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-3 py-2">
                                <input 
                                    type="checkbox"
                                    id="isDefault"
                                    checked={formData.is_default}
                                    onChange={e => setFormData({...formData, is_default: e.target.checked})}
                                    className="w-5 h-5 accent-orange-600 rounded"
                                />
                                <label htmlFor="isDefault" className="font-bold text-gray-700 dark:text-gray-300 select-none cursor-pointer">Set as default address</label>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button 
                                    type="button"
                                    onClick={resetForm}
                                    className="flex-1 py-4 border-2 border-gray-100 text-gray-500 rounded-2xl font-black hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit"
                                    disabled={loading}
                                    className="flex-[2] py-4 bg-orange-600 text-white rounded-2xl font-black shadow-lg shadow-orange-100 dark:shadow-none hover:bg-orange-700 transition-all flex items-center justify-center gap-2"
                                >
                                    {loading ? <Loader2 className="animate-spin w-5 h-5"/> : 'Save Address'}
                                </button>
                            </div>
                        </form>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {addresses.map((addr) => (
                            <div 
                                key={addr.id} 
                                className={`bg-white rounded-[2rem] border-2 p-6 transition-all hover:shadow-xl dark:bg-gray-900 ${
                                    addr.is_default 
                                    ? 'border-orange-500 shadow-lg shadow-orange-50 dark:shadow-none' 
                                    : 'border-gray-100 dark:border-gray-800'
                                } group relative overflow-hidden`}
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                                            addr.type === 'Home' ? 'bg-orange-100 text-orange-600' :
                                            addr.type === 'Office' ? 'bg-blue-100 text-blue-600' :
                                            'bg-purple-100 text-purple-600'
                                        } dark:bg-opacity-20`}>
                                            {addr.type === 'Home' ? <Home size={24}/> :
                                             addr.type === 'Office' ? <Building size={24}/> :
                                             <MapPin size={24}/>}
                                        </div>
                                        <div>
                                            <h3 className="font-black text-gray-900 dark:text-white">{addr.type}</h3>
                                            {addr.is_default && <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest">Default</span>}
                                        </div>
                                    </div>
                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button 
                                            onClick={() => handleEdit(addr)}
                                            className="p-2 hover:bg-orange-50 text-orange-600 rounded-xl dark:hover:bg-orange-950/20"
                                            title="Edit"
                                        >
                                            <Edit2 size={18} />
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(addr.id)}
                                            className="p-2 hover:bg-red-50 text-red-600 rounded-xl dark:hover:bg-red-950/20"
                                            title="Delete"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-2 mb-4">
                                    <p className="font-black text-gray-800 dark:text-gray-200">{addr.customer_name}</p>
                                    <p className="text-gray-500 text-sm font-medium leading-relaxed dark:text-gray-400">
                                        {addr.address_line}, {addr.city}, {addr.state} - {addr.pincode}
                                    </p>
                                </div>

                                <div className="absolute top-4 right-4 text-gray-100 dark:text-gray-800 -z-10 group-hover:text-gray-50 dark:group-hover:text-gray-800 transition-colors">
                                    <MapPin size={120} strokeWidth={0.5} />
                                </div>
                            </div>
                        ))}

                        {addresses.length === 0 && (
                            <div className="col-span-full py-20 text-center bg-white rounded-[2.5rem] border-2 border-dashed border-gray-100 dark:bg-gray-900 dark:border-gray-800">
                                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 dark:bg-gray-800">
                                    <MapPin className="text-gray-300" size={40} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No addresses saved</h2>
                                <p className="text-gray-500 mb-8 font-medium">Add your delivery address to get started!</p>
                                <button 
                                    onClick={() => setIsAdding(true)}
                                    className="bg-orange-600 text-white px-8 py-3 rounded-2xl font-black shadow-lg shadow-orange-100 dark:shadow-none hover:bg-orange-700 transition-all"
                                >
                                    Add New Address
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
