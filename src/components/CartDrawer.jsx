import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';

function CartItem({ item, onAdd, onRemove }) {
    const { product, quantity } = item;
    return (
        <div className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-b-0">
            <div className="w-16 h-16 bg-gray-50 rounded-lg p-1 border border-gray-100 flex-shrink-0">
                <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
            </div>
            <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-gray-800 line-clamp-1">{product.name}</h4>
                <div className="text-xs text-gray-500 mb-2">{product.quantityLabel}</div>
                <div className="text-sm font-bold text-gray-900">₹{product.price * quantity}</div>
            </div>
            <div className="flex-shrink-0">
                <div className="h-8 w-20 bg-green-600 rounded-lg flex items-center justify-between px-1 shadow-sm mt-1">
                    <button
                        onClick={() => onRemove(product.id)}
                        className="w-6 h-6 flex items-center justify-center text-white hover:bg-green-700 rounded transition-colors"
                    >
                        <Minus size={14} strokeWidth={3} />
                    </button>
                    <span className="text-white font-bold text-sm w-4 text-center">{quantity}</span>
                    <button
                        onClick={() => onAdd(product)}
                        disabled={quantity >= product.stock}
                        className={`w-6 h-6 flex items-center justify-center text-white rounded transition-colors ${quantity >= product.stock ? 'opacity-50 cursor-not-allowed' : 'hover:bg-green-700'}`}
                    >
                        <Plus size={14} strokeWidth={3} />
                    </button>
                </div>
            </div>
        </div >
    );
}

export default function CartDrawer({ isOpen, onClose, cartItems, onAddToCart, onRemoveFromCart, cartTotal }) {
    const navigate = useNavigate();

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 z-50 transition-opacity backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Drawer */}
            <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white shadow-2xl flex flex-col transform transition-transform duration-300 translate-x-0">
                {/* Header */}
                <div className="px-5 py-4 flex items-center justify-between border-b border-gray-100 bg-white">
                    <div className="flex items-center gap-2">
                        <h2 className="text-xl font-extrabold text-gray-900">My Cart</h2>
                        <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-0.5 rounded-full">
                            {cartItems.reduce((acc, item) => acc + item.quantity, 0)} items
                        </span>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors focus:outline-none"
                    >
                        <X size={20} className="font-bold" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-5 bg-gray-50/50">
                    {cartItems.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                            <div className="bg-gray-100 p-6 rounded-full">
                                <ShoppingBag size={48} strokeWidth={1.5} className="text-gray-300" />
                            </div>
                            <p className="text-lg font-bold text-gray-600">Your cart is empty</p>
                            <p className="text-sm text-gray-400 text-center max-w-[200px]">Looks like you haven't added anything to your cart yet.</p>
                            <button
                                onClick={onClose}
                                className="mt-4 bg-orange-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-orange-700 transition"
                            >
                                Start Shopping
                            </button>
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                            {cartItems.map((item) => (
                                <CartItem
                                    key={item.product.id}
                                    item={item}
                                    onAdd={onAddToCart}
                                    onRemove={onRemoveFromCart}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                    <div className="p-5 bg-white border-t border-gray-100 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
                        <div className="space-y-3 mb-4">
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Item Total</span>
                                <span className="font-medium text-gray-800">₹{cartTotal}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Delivery Fee</span>
                                <span className="font-medium text-green-600">FREE</span>
                            </div>
                            <div className="border-t border-gray-100 pt-3 flex justify-between">
                                <span className="font-bold text-gray-900 text-lg">To Pay</span>
                                <span className="font-extrabold text-gray-900 text-lg">₹{cartTotal}</span>
                            </div>
                        </div>

                        <button
                            onClick={() => {
                                onClose();
                                navigate('/checkout');
                            }}
                            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-between px-6 transition-colors shadow-lg shadow-green-600/30"
                        >
                            <div className="flex flex-col items-start leading-tight">
                                <span className="text-sm font-semibold opacity-90">Total</span>
                                <span className="font-extrabold">₹{cartTotal}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                Proceed to Checkout <span className="text-xl">→</span>
                            </div>
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
