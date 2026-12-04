import { Package, Pencil, Trash2 } from 'lucide-react';
import Badge from '../shared/Badge';
import { formatCurrency } from '../../utils/formatCurrency';
import { useSettings } from '../../context/SettingsContext';
import { LOW_STOCK_THRESHOLD } from '../../utils/constants';

function getStockStatus(product, threshold) {
  if (product.type === 'service') return { label: 'Service', variant: 'info' };
  if (product.quantity === null || product.quantity <= 0)
    return { label: 'Out of Stock', variant: 'danger' };
  if (product.quantity <= threshold)
    return { label: 'Low Stock', variant: 'warning' };
  return { label: 'In Stock', variant: 'success' };
}

export default function InventoryTable({ products, onEdit, onDelete }) {
  const { settings } = useSettings();
  const threshold = settings.lowStockThreshold ?? LOW_STOCK_THRESHOLD;

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
      <table className="w-full min-w-[800px]">
        <thead className="bg-gray-50 border-b border-gray-100">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Image</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Name</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">SKU</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Category</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Type</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Price</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Qty</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {products.map((product) => {
            const status = getStockStatus(product, threshold);
            return (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="w-10 h-10 rounded bg-gray-50 flex items-center justify-center overflow-hidden">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <Package size={18} className="text-gray-300" />
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 font-medium text-gray-900">{product.name}</td>
                <td className="px-4 py-3 text-sm text-gray-500 font-mono">{product.sku}</td>
                <td className="px-4 py-3 text-sm text-gray-600 capitalize">{product.category}</td>
                <td className="px-4 py-3 text-sm text-gray-600 capitalize">{product.type}</td>
                <td className="px-4 py-3 text-sm font-medium">
                  {formatCurrency(product.price, settings.currency)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  {product.type === 'service' ? '—' : product.quantity}
                </td>
                <td className="px-4 py-3">
                  <Badge variant={status.variant}>{status.label}</Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <button
                      onClick={() => onEdit(product)}
                      className="p-1.5 text-gray-400 hover:text-accent hover:bg-accent/10 rounded"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => onDelete(product)}
                      className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
