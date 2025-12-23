'use client';

import { useState } from 'react';
import '../styles/filters.css';

type FilterCategory = {
  id: string;
  name: string;
  options: string[];
};

export default function Filters() {
  const [filters, setFilters] = useState<Record<string, string[]>>({});

  const filterCategories: FilterCategory[] = [
    { id: 'ideal-for', name: 'IDEAL FOR', options: ['All', 'Men', 'Women', 'Kids'] },
    { id: 'occasion', name: 'OCCASION', options: ['All', 'Wedding', 'Party', 'Casual', 'Formal'] },
    { id: 'work', name: 'WORK', options: ['All', 'Office', 'Outdoor', 'Home'] },
    { id: 'fabric', name: 'FABRIC', options: ['All', 'Cotton', 'Silk', 'Wool', 'Linen'] },
    { id: 'segment', name: 'SEGMENT', options: ['All', 'Premium', 'Standard', 'Economy'] },
    { id: 'suitable-for', name: 'SUITABLE FOR', options: ['All', 'Summer', 'Winter', 'All Seasons'] },
    { id: 'raw-materials', name: 'RAW MATERIALS', options: ['All', 'Organic', 'Recycled', 'Natural'] },
    { id: 'pattern', name: 'PATTERN', options: ['All', 'Solid', 'Printed', 'Embroidered', 'Striped'] },
  ];

  const handleFilterChange = (categoryId: string, option: string) => {
    setFilters(prev => {
      const currentOptions = prev[categoryId] || [];
      let newOptions;
      
      if (option === 'All') {
        newOptions = ['All'];
      } else if (currentOptions.includes('All')) {
        newOptions = [option];
      } else if (currentOptions.includes(option)) {
        newOptions = currentOptions.filter(o => o !== option);
      } else {
        newOptions = [...currentOptions, option];
      }

      if (newOptions.length === 0) {
        const { [categoryId]: removed, ...rest } = prev;
        return rest;
      }

      return { ...prev, [categoryId]: newOptions };
    });
  };

  return (
    <div className="filters-sidebar">
      <h2 className="filters-title">FILTERS</h2>
      
      <div className="filters-categories">
        {filterCategories.map(category => (
          <div key={category.id} className="filter-category">
            <h3 className="filter-category-title">{category.name}</h3>
            <div className="filter-options">
              {category.options.map(option => (
                <label key={option} className="filter-option">
                  <input
                    type="checkbox"
                    checked={filters[category.id]?.includes(option) || 
                            (option === 'All' && (!filters[category.id] || filters[category.id].length === 0))}
                    onChange={() => handleFilterChange(category.id, option)}
                    className="filter-checkbox"
                  />
                  <span className="filter-option-label">{option}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}