import React from 'react';
import { Heart, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';

export default function Wishlist({ wishlist, cartItems, onAddToCart, onRemoveFromCart, toggleWishlist }) {
    return (
        <div className="min-h-screen bg-white pb-20 dark:bg-gray-950 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link to="/home" className="p-2 hover:bg-gray-100 rounded-full transition-colors dark:hover:bg-gray-800 dark:text-gray-400">
                            <ArrowLeft size={20} />
                        </Link>
                        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight dark:text-white flex items-center gap-3">
                            <Heart className="text-orange-600 fill-orange-600" size={28} /> My Wishlist
                        </h1>
                    </div>
                    <span className="text-sm font-bold text-gray-400 dark:text-gray-500">{wishlist.length} Items</span>
                </div>

                {wishlist.length > 0 ? (
                    <ProductGrid
                        products={wishlist}
                        cartItems={cartItems}
                        onAddToCart={onAddToCart}
                        onRemoveFromCart={onRemoveFromCart}
                        wishlist={wishlist}
                        toggleWishlist={toggleWishlist}
                    />
                ) : (
                    <div className="py-20 flex flex-col items-center justify-center text-center">
                        <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mb-6 dark:bg-orange-900/20">
                            <Heart size={48} className="text-orange-200 dark:text-orange-900/50" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-2 dark:text-white">Your wishlist is empty</h2>
                        <p className="text-gray-500 max-w-xs mb-8 dark:text-gray-400">Save items you love and they will appear here. Start exploring our fresh collection!</p>
                        <Link
                            to="/home"
                            className="bg-orange-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-700 transition-all shadow-lg shadow-orange-200 dark:shadow-none"
                        >
                            Back to Shopping
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
