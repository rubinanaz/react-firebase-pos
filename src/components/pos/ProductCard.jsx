import { memo } from 'react';
import { Package } from 'lucide-react';
import Badge from '../shared/Badge';
import { formatCurrency } from '../../utils/formatCurrency';
import { useSettings } from '../../context/SettingsContext';
import { LOW_STOCK_THRESHOLD } from '../../utils/constants';

function getStockStatus(product) {
  if (product.type === 'service') return { label: 'Service', variant: 'info' };
  if (product.quantity === null || product.quantity <= 0)
    return { label: 'Out of Stock', variant: 'danger' };
  if (product.quantity <= LOW_STOCK_THRESHOLD)
    return { label: 'Low Stock', variant: 'warning' };
  return { label: 'In Stock', variant: 'success' };
}

function ProductCard({ product, onAdd }) {
  const { settings } = useSettings();
  const status = getStockStatus(product);
  const outOfStock =
    product.type === 'product' && product.quantity !== null && product.quantity <= 0;

  return (
    <button
      type="button"
      onClick={() => !outOfStock && onAdd(product)}
      disabled={outOfStock}
      className={`bg-white rounded-xl p-4 text-left transition-all border border-gray-100 w-full ${
        outOfStock
          ? 'opacity-50 cursor-not-allowed'
          : 'hover:shadow-lg hover:-translate-y-1 cursor-pointer'
      }`}
    >
      <div className="relative h-32 bg-gray-50 rounded-lg mb-3 overflow-hidden flex items-center justify-center">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <Package size={40} className="text-gray-300" />
        )}
        <div className="absolute top-2 right-2">
          <Badge variant={status.variant}>{status.label}</Badge>
        </div>
      </div>
      <h3 className="font-semibold text-gray-900 truncate">{product.name}</h3>
      <p className="text-accent font-bold mt-1">
        {formatCurrency(product.price, settings.currency)}
      </p>
      {product.type === 'product' && product.quantity !== null && (
        <p className="text-xs text-gray-500 mt-1">Qty: {product.quantity}</p>
      )}
    </button>
  );
}

export default memo(ProductCard);
