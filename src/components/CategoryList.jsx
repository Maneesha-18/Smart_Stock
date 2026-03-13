import React from 'react';
import CategoryCard from './CategoryCard';

export default function CategoryList({ categories, selectedCategory, onSelectCategory }) {
    return (
        <section className="py-6 sm:py-8 bg-white mb-4 shadow-sm border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-6 tracking-tight">
                    Shop by Category
                </h2>
                {/* Horizontal scroll container with hidden scrollbar */}
                <div className="flex overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide snap-x">
                    {categories.map((category, index) => (
                        <div
                            key={index}
                            className="snap-start flex-shrink-0"
                            onClick={() => onSelectCategory(category.name === selectedCategory ? null : category.name)}
                        >
                            <CategoryCard
                                category={category}
                                isSelected={selectedCategory === category.name}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
