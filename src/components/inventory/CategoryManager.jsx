import { useState } from 'react';
import { Plus, Trash2, Tag } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CategoryManager({ categories, onAdd, onDelete }) {
  const [newName, setNewName] = useState('');

  const handleAdd = () => {
    const name = newName.trim().toLowerCase();
    if (!name) {
      toast.error('Enter a category name');
      return;
    }
    if (categories.some((c) => c.name === name)) {
      toast.error('Category already exists');
      return;
    }
    onAdd({
      id: `cat-${Date.now()}`,
      name,
      label: newName.trim().charAt(0).toUpperCase() + newName.trim().slice(1).toLowerCase(),
    });
    setNewName('');
    toast.success('Category added');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <div className="flex items-center gap-2 mb-4">
        <Tag size={20} className="text-accent" />
        <h3 className="font-semibold text-gray-900">Categories</h3>
      </div>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="New category name..."
          className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
        />
        <button
          onClick={handleAdd}
          className="flex items-center gap-1 px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent/90"
        >
          <Plus size={16} />
          Add
        </button>
      </div>
      <ul className="space-y-2">
        {categories.map((cat) => (
          <li
            key={cat.id}
            className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded-lg"
          >
            <span className="text-sm font-medium text-gray-700 capitalize">{cat.label}</span>
            <button
              onClick={() => onDelete(cat)}
              className="p-1 text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
