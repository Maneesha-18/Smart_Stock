import React, { useState } from 'react';
import { ArrowRight, ChevronRight, MapPin, CreditCard, Smartphone, Building, Truck, Ticket, Percent, Zap, ShieldCheck } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Checkout({ cartItems, cartTotal, setCartItems, user }) {
    const navigate = useNavigate();
    const [selectedPayment, setSelectedPayment] = useState('upi');
    const [couponCode, setCouponCode] = useState('');
    const [discount, setDiscount] = useState(0);
    const [couponError, setCouponError] = useState('');
    const [isCouponApplied, setIsCouponApplied] = useState(false);
    const [isPlacingOrder, setIsPlacingOrder] = useState(false);
    const [orderError, setOrderError] = useState('');

    const deliveryFee = 25;
    const platformFee = 5;

    const handleApplyCoupon = () => {
        setCouponError('');
        const code = couponCode.toUpperCase();
        if (code === 'SAVE20') {
            if (cartTotal < 100) {
                setCouponError('Minimum order for SAVE20 is ₹100');
                return;
            }
            setDiscount(20);
            setIsCouponApplied(true);
        } else if (code === 'WELCOME10') {
            setDiscount(10);
            setIsCouponApplied(true);
        } else if (code === 'FREESHIP') {
            setDiscount(deliveryFee);
            setIsCouponApplied(true);
        } else {
            setCouponError('Invalid coupon code');
        }
    };

    const finalTotal = cartTotal + deliveryFee + platformFee - discount;

    const handlePlaceOrder = async () => {
        if (cartItems.length === 0) return;

        try {
            setIsPlacingOrder(true);
            setOrderError('');
            console.log('Starting order placement for', cartItems.length, 'items');

            const orderNumber = 'ORD-' + Math.floor(100000 + Math.random() * 900000);

            // 1. Create the Order
            const { data: orderData, error: orderError } = await supabase
                .from('orders')
                .insert([{
                    order_number: orderNumber,
                    customer_name: user?.name || 'Guest User', 
                    customer_phone: user?.phone || '',
                    address: user?.address || '123 Tech Park Road, Block B, Whitefield, Bangalore, KA - 560100',
                    total_amount: finalTotal,
                    status: 'Order Confirmed'
                }])
                .select()
                .single();

            if (orderError) {
                console.error('Order creation failed:', orderError);
                throw new Error('Failed to create order: ' + orderError.message);
            }
            
            console.log('Order created successfully:', orderData.id);

            // 2. Reduce Stock and Create Order Items
            console.log('Updating stock for products...');
            const stockUpdates = cartItems.map(async (item) => {
                // Fetch current stock directly from DB to be safe before updating
                const { data: pData, error: pError } = await supabase
                    .from('products')
                    .select('stock')
                    .eq('id', item.product.id)
                    .single();
                
                if (pError) {
                    console.error(`Error fetching latest stock for product ${item.product.id}:`, pError);
                }

                const currentStock = pData ? pData.stock : item.product.stock;
                const newStock = Math.max(0, currentStock - item.quantity);
                
                console.log(`Product ${item.product.id}: ${currentStock} -> ${newStock}`);

                return supabase
                    .from('products')
                    .update({ stock: newStock })
                    .eq('id', item.product.id);
            });

            const orderItemsData = cartItems.map(item => ({
                order_id: orderData.id,
                product_id: item.product.id,
                product_name: item.product.name,
                price: item.product.price,
                quantity: item.quantity
            }));

            const [stockResults, orderItemsResult] = await Promise.all([
                Promise.all(stockUpdates),
                supabase.from('order_items').insert(orderItemsData)
            ]);

            // Check for stock update errors
            const failedStockUpdate = stockResults.find(res => res.error);
            if (failedStockUpdate) {
                console.error('One or more stock updates failed:', failedStockUpdate.error);
                // We'll proceed but set an error for visibility
                setOrderError('Warning: Order placed, but stock update failed.');
            }

            // Check for order items errors
            if (orderItemsResult.error) {
                console.error('Order items insertion failed:', orderItemsResult.error);
                throw new Error('Order items failed: ' + orderItemsResult.error.message);
            }

            console.log('Order flow completed successfully');

            // Success: Clear cart and navigate
            setCartItems([]);
            navigate(`/track/${orderNumber}`);
        } catch (err) {
            console.error('Checkout error:', err);
            setOrderError('Failed to place order: ' + err.message);
        } finally {
            setIsPlacingOrder(false);
        }
    };

    return (
        <div className="flex-1 bg-gray-50 pb-16 dark:bg-gray-950 transition-colors duration-300">
            {/* Checkout Navbar */}
            <div className="bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link to="/home" className="text-xl font-bold text-gray-900 tracking-tight dark:text-white">
                        SmartStock<span className="text-orange-600 font-semibold ml-1 text-base">Enterprise</span>
                    </Link>
                    <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1.5 rounded-full text-sm font-bold dark:bg-green-900/20">
                        <ShieldCheck size={16} /> 100% Secure
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="lg:col-span-2 space-y-6">
                        {/* Address Section */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 dark:bg-gray-900 dark:border-gray-800">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 dark:bg-orange-950/30">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">Delivery Address</h2>
                                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Where should we deliver?</p>
                                    </div>
                                </div>
                                <button className="text-orange-600 font-bold text-sm hover:underline">Edit</button>
                            </div>
                            <div className="p-4 border-2 border-orange-500 bg-orange-50/50 rounded-2xl dark:bg-orange-900/10">
                                <p className="font-bold text-gray-900 dark:text-white">Maneesha R</p>
                                <p className="text-sm text-gray-500 mt-1 dark:text-gray-400">123 Tech Park Road, Block B, Whitefield, Bangalore, KA - 560100</p>
                                <p className="text-sm text-orange-600 font-bold mt-2">Home • 10-15 Mins Delivery</p>
                            </div>
                        </div>

                        {/* Payment Section */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 dark:bg-gray-900 dark:border-gray-800">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 dark:bg-orange-950/30">
                                    <CreditCard size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">Payment Method</h2>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Select your payment type</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    { id: 'upi', name: 'UPI (GPay, PhonePe)', icon: Smartphone },
                                    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard },
                                    { id: 'banking', name: 'Net Banking', icon: Building },
                                    { id: 'cod', name: 'Cash on Delivery', icon: Truck },
                                ].map((method) => (
                                    <button
                                        key={method.id}
                                        onClick={() => setSelectedPayment(method.id)}
                                        className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${selectedPayment === method.id
                                                ? 'border-orange-600 bg-orange-50 dark:bg-orange-900/10'
                                                : 'border-gray-100 hover:border-gray-200 dark:border-gray-800 dark:hover:border-gray-700'
                                            }`}
                                    >
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selectedPayment === method.id ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-400 dark:bg-gray-800'
                                            }`}>
                                            <method.icon size={20} />
                                        </div>
                                        <span className={`font-bold text-sm ${selectedPayment === method.id ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>
                                            {method.name}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Coupons Section */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 dark:bg-gray-900 dark:border-gray-800">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 dark:bg-orange-950/30">
                                    <Ticket size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">Coupons & Offers</h2>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Apply code for discounts</p>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <div className="flex-1 relative">
                                    <input
                                        type="text"
                                        placeholder="Enter Coupon Code"
                                        value={couponCode}
                                        onChange={(e) => setCouponCode(e.target.value)}
                                        disabled={isCouponApplied}
                                        className="w-full pl-4 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-orange-500 uppercase font-bold dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                                    />
                                    {isCouponApplied && (
                                        <Zap size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500 fill-green-500" />
                                    )}
                                </div>
                                {isCouponApplied ? (
                                    <button
                                        onClick={() => { setIsCouponApplied(false); setDiscount(0); setCouponCode(''); }}
                                        className="px-6 py-3 bg-red-50 text-red-600 font-bold rounded-xl text-sm hover:bg-red-100 transition-colors"
                                    >
                                        Remove
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleApplyCoupon}
                                        className="px-8 py-3 bg-gray-900 text-white font-bold rounded-xl text-sm hover:bg-black transition-colors dark:bg-orange-600 dark:hover:bg-orange-700"
                                    >
                                        Apply
                                    </button>
                                )}
                            </div>
                            {couponError && <p className="text-xs text-red-500 font-bold mt-2 ml-1">{couponError}</p>}

                            <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                                {['SAVE20', 'FREESHIP', 'WELCOME10'].map(code => (
                                    <button
                                        key={code}
                                        onClick={() => { setCouponCode(code); }}
                                        className="flex-shrink-0 px-3 py-1.5 bg-orange-50 border border-orange-100 rounded-lg text-xs font-bold text-orange-600 dark:bg-orange-950/20 dark:border-orange-900/40"
                                    >
                                        {code}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sticky top-28 dark:bg-gray-900 dark:border-gray-800">
                            <h2 className="text-xl font-extrabold text-gray-900 mb-8 flex items-center gap-3 dark:text-white">
                                <Percent size={22} className="text-orange-600" /> Price Details
                            </h2>

                            <div className="space-y-5 text-sm">
                                <div className="flex justify-between text-gray-500 font-medium">
                                    <span>Items Total ({cartItems.length})</span>
                                    <span className="text-gray-900 font-bold dark:text-white">₹{cartTotal}</span>
                                </div>
                                <div className="flex justify-between text-gray-500 font-medium">
                                    <span>Delivery Fee</span>
                                    <span className="text-green-600 font-bold">₹{deliveryFee}</span>
                                </div>
                                <div className="flex justify-between text-gray-500 font-medium">
                                    <span>Platform Fee</span>
                                    <span className="text-gray-900 font-bold dark:text-white">₹{platformFee}</span>
                                </div>
                                {discount > 0 && (
                                    <div className="flex justify-between text-green-600 font-bold bg-green-50 p-2 rounded-lg dark:bg-green-900/10">
                                        <span>Coupon Discount ({couponCode})</span>
                                        <span>-₹{discount}</span>
                                    </div>
                                )}
                                <div className="h-px bg-gray-100 my-6 dark:bg-gray-800"></div>
                                <div className="flex justify-between text-lg font-black text-gray-900 dark:text-white">
                                    <span>Grand Total</span>
                                    <span>₹{finalTotal}</span>
                                </div>
                            </div>

                            <div className="mt-8 p-4 bg-orange-50 rounded-2xl flex items-center gap-4 dark:bg-orange-950/20">
                                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-orange-600 dark:bg-gray-900">
                                    <Truck size={20} />
                                </div>
                                <p className="text-xs font-bold text-orange-800 dark:text-orange-300">Your order will be delivered within <span className="font-black">15 Minutes</span></p>
                            </div>

                            <button
                                onClick={handlePlaceOrder}
                                disabled={isPlacingOrder || cartItems.length === 0}
                                className={`w-full mt-8 py-4 bg-orange-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-orange-100 hover:bg-orange-700 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 dark:shadow-none ${isPlacingOrder ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {isPlacingOrder ? (
                                    <>Processing... <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div></>
                                ) : (
                                    <>Place Order <ArrowRight size={22} /></>
                                )}
                            </button>

                            {orderError && (
                                <p className="text-center text-xs text-red-500 font-bold mt-4">
                                    {orderError}
                                </p>
                            )}

                            <p className="text-center text-[10px] text-gray-400 mt-6 font-bold uppercase tracking-widest">Safe and secure payments • Easy cancellations</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
