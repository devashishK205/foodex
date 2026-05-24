import React from 'react';

const categories = ["All", "Fast Food", "Indian", "Italian", "Chinese", "Beverages", "Desserts", "Healthy"];

const Category = ({ activeCategory, setActiveCategory }) => {
    return (
        <div className="flex overflow-x-auto gap-3 pb-4 mb-6 scrollbar-hide">
            {categories.map((category, index) => (
                <button
                    key={index}
                    onClick={() => setActiveCategory(category)}
                    className={`whitespace-nowrap px-6 py-2 rounded-full font-medium transition-colors ${
                        activeCategory === category 
                        ? 'bg-orange-500 text-white shadow-md' 
                        : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                    }`}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};

export default Category;
