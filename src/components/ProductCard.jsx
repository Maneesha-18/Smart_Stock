import React from 'react';
import { Plus, Minus, Star, Heart, Clock, Zap } from 'lucide-react';

export default function ProductCard({
    product,
    cartQuantity,
    onAddToCart,
    onRemoveFromCart,
    isWishlisted,
    onToggleWishlist,
    onView
}) {
    const isLowStock = product.stock > 0 && product.stock < 5;
    const isOutOfStock = product.stock === 0;

    const handleAddToCart = (e) => {
        e.stopPropagation();
        onAddToCart(product);
    };

    const handleRemoveFromCart = (e) => {
        e.stopPropagation();
        onRemoveFromCart(product.id);
    };

    const handleWishlist = (e) => {
        e.stopPropagation();
        onToggleWishlist(product);
    };

    return (
        <div
            onClick={() => onView && onView(product)}
            className="bg-white rounded-2xl p-3 md:p-4 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full cursor-pointer dark:bg-gray-900 dark:border-gray-800 dark:hover:shadow-orange-900/10"
        >
            {/* Image Section */}
            <div className="relative aspect-square mb-3 md:mb-4 bg-gray-50 rounded-xl overflow-hidden dark:bg-gray-800">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500 ease-out dark:mix-blend-normal"
                />

                {/* Wishlist Button */}
                <button
                    onClick={handleWishlist}
                    className={`absolute top-2 right-2 p-2 rounded-full shadow-md transition-all active:scale-95 z-10 ${isWishlisted
                        ? 'bg-orange-600 text-white'
                        : 'bg-white/80 backdrop-blur-sm text-gray-400 hover:text-orange-500 dark:bg-gray-700/80'
                        }`}
                >
                    <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
                </button>

                {/* Stock Badges */}
                {isOutOfStock && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center z-10 dark:bg-gray-950/60">
                        <span className="bg-gray-900 text-white text-[10px] md:text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                            Out of Stock
                        </span>
                    </div>
                )}

                {isLowStock && !isOutOfStock && (
                    <div className="absolute bottom-2 left-2">
                        <span className="bg-orange-100 text-orange-700 text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-sm border border-orange-200 animate-pulse">
                            <Zap size={10} fill="currentColor" /> Only {product.stock} left
                        </span>
                    </div>
                )}
            </div>

            {/* Content Section */}
            <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-1.5 mb-3">
                    <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                                key={star}
                                size={12}
                                className={star <= Math.round(product.rating || 0) ? 'text-orange-500 fill-orange-500' : 'text-gray-300 dark:text-gray-600'}
                            />
                        ))}
                    </div>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">({product.reviewsCount || '0'} reviews)</span>
                </div>

                <h3 className="text-gray-900 font-bold text-sm md:text-base mb-1 line-clamp-2 leading-tight group-hover:text-orange-600 transition-colors dark:text-gray-100">
                    {product.name}
                </h3>

                <p className="text-gray-400 text-[10px] md:text-xs font-medium mb-1 dark:text-gray-500">
                    {product.quantityLabel}
                </p>

                <div className="flex items-center gap-1 text-[10px]  md:text-xs text-gray-500 font-medium mb-3 dark:text-gray-400">
                    <Clock size={12} className="text-gray-400" />
                    Delivery in 10-15 mins
                </div>

                <div className="mt-auto flex items-center justify-between gap-2">
                    <div className="flex flex-col">
                        <span className="text-xs text-gray-400 font-medium line-through">₹{Math.floor(product.price * 1.2)}</span>
                        <span className="text-gray-900 font-extrabold text-sm md:text-lg dark:text-white">₹{product.price}</span>
                    </div>

                    {cartQuantity > 0 ? (
                        <div className="flex items-center bg-orange-600 text-white rounded-lg overflow-hidden shadow-lg shadow-orange-100 active:scale-95 transition-all dark:shadow-none">
                            <button
                                onClick={handleRemoveFromCart}
                                className="p-1.5 md:p-2 hover:bg-orange-700"
                            >
                                <Minus size={16} strokeWidth={3} />
                            </button>
                            <span className="w-6 md:w-8 text-center font-bold text-xs md:text-sm">{cartQuantity}</span>
                            <button
                                onClick={handleAddToCart}
                                disabled={cartQuantity >= product.stock}
                                className="p-1.5 md:p-2 hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Plus size={16} strokeWidth={3} />
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={handleAddToCart}
                            disabled={isOutOfStock}
                            className={`px-5 py-2 md:px-7 md:py-2.5 rounded-xl text-orange-600 font-bold text-xs md:text-sm uppercase tracking-wide border-2 border-orange-100 bg-orange-50 transition-all hover:bg-orange-600 hover:text-white hover:border-orange-600 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm dark:bg-orange-900/20 dark:border-orange-900/30 ${isOutOfStock ? 'grayscale' : ''}`}
                        >
                            Add
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
