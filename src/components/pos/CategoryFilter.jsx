import { memo } from 'react';

function CategoryFilter({ categories, selected, onSelect }) {
  const allCategories = [{ id: 'all', name: 'all', label: 'All' }, ...categories];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
      {allCategories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onSelect(cat.name)}
          className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            selected === cat.name
              ? 'bg-accent text-white'
              : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}

export default memo(CategoryFilter);
