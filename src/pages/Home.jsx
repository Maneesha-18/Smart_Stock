import React, { useState } from 'react';
import CategoryList from '../components/CategoryList';
import ProductGrid from '../components/ProductGrid';
export default function Home({
    products,
    categories,
    cartItems,
    onAddToCart,
    onRemoveFromCart,
    wishlist,
    toggleWishlist,
    recentProducts,
    addToRecent
}) {
    const [selectedCategory, setSelectedCategory] = useState(null);

    const displayProducts = selectedCategory
        ? products.filter(product => product.category === selectedCategory)
        : products;

    return (
        <div className="bg-white dark:bg-gray-950 transition-colors duration-300">
            <CategoryList
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
            />

            <ProductGrid
                products={displayProducts}
                cartItems={cartItems}
                onAddToCart={onAddToCart}
                onRemoveFromCart={onRemoveFromCart}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
                onView={(product) => addToRecent(product)}
            />

            {recentProducts.length > 0 && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-100 dark:border-gray-800">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-6 tracking-tight dark:text-white">
                        Recently Viewed
                    </h2>
                    <ProductGrid
                        products={recentProducts}
                        cartItems={cartItems}
                        onAddToCart={onAddToCart}
                        onRemoveFromCart={onRemoveFromCart}
                        wishlist={wishlist}
                        toggleWishlist={toggleWishlist}
                    />
                </div>
            )}
        </div>
    );
}
