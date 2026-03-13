import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({
    products,
    cartItems,
    onAddToCart,
    onRemoveFromCart,
    wishlist = [],
    toggleWishlist,
    onView
}) {
    return (
        <section className="py-8 bg-gray-50 pb-20 dark:bg-gray-950 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-6 tracking-tight dark:text-white">
                    Explore Products
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6">
                    {products.map((product) => {
                        const cartItem = cartItems.find((item) => item.product.id === product.id);
                        const cartQuantity = cartItem ? cartItem.quantity : 0;
                        const isWishlisted = wishlist.some(item => item.id === product.id);

                        return (
                            <ProductCard
                                key={product.id}
                                product={product}
                                cartQuantity={cartQuantity}
                                onAddToCart={onAddToCart}
                                onRemoveFromCart={onRemoveFromCart}
                                isWishlisted={isWishlisted}
                                onToggleWishlist={toggleWishlist}
                                onView={onView}
                            />
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
