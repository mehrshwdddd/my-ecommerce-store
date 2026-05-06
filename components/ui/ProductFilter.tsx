'use client';

import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

interface ProductFilterProps {
  onSearchChange: (search: string) => void;
  onCategoryChange: (category: string) => void;
  categories: string[];
  selectedCategory: string;
}

export default function ProductFilter({
  onSearchChange,
  onCategoryChange,
  categories,
  selectedCategory,
}: ProductFilterProps) {
  
  const [search, setSearch] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
    onSearchChange(value);
  };

  return (
    <div className="mb-6 space-y-4">
      <div className="relative">
        <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="searching..."
          value={search}
          onChange={handleSearchChange}
          className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCategoryChange('')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            selectedCategory === ''
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              selectedCategory === category
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
