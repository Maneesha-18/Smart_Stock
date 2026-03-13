import React from 'react';

export default function CategoryCard({ category, isSelected }) {
    return (
        <div className="group flex flex-col items-center justify-center space-y-3 cursor-pointer mx-2 min-w-[100px] sm:min-w-[120px]">
            <div className={`relative w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden transition-all duration-300 transform group-hover:-translate-y-1 ${isSelected ? 'ring-4 ring-orange-500 ring-offset-2' : 'bg-gray-100 shadow-sm border border-gray-100 group-hover:shadow-md'}`}>
                <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                />
            </div>
            <span className={`text-xs sm:text-sm font-semibold text-center leading-tight transition-colors w-full break-words ${isSelected ? 'text-orange-600' : 'text-gray-700 group-hover:text-orange-600'}`}>
                {category.name}
            </span>
        </div>
    );
}
