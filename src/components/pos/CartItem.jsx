import { memo } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { useSettings } from '../../context/SettingsContext';

function CartItem({ item, onUpdateQty, onRemove }) {
  const { settings } = useSettings();
  const lineTotal = item.price * item.quantity;
  const maxQty = item.type === 'service' ? null : item.stockQty;

  return (
    <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 py-3 border-b border-gray-100 last:border-0">
      <div className="flex-1 min-w-[120px] basis-full sm:basis-auto">
        <p className="font-medium text-gray-900 truncate">{item.name}</p>
        <p className="text-sm text-gray-500">
          {formatCurrency(item.price, settings.currency)} each
        </p>
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onUpdateQty(item.id, item.quantity - 1, maxQty)}
          className="w-7 h-7 flex items-center justify-center rounded-md border border-gray-200 bg-white hover:bg-gray-50 text-gray-600"
        >
          <Minus size={14} />
        </button>
        <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
        <button
          type="button"
          onClick={() => onUpdateQty(item.id, item.quantity + 1, maxQty)}
          className="w-7 h-7 flex items-center justify-center rounded-md border border-gray-200 bg-white hover:bg-gray-50 text-gray-600"
        >
          <Plus size={14} />
        </button>
      </div>
      <p className="text-sm font-semibold text-gray-900 min-w-[3.5rem] text-right shrink-0 ml-auto sm:ml-0">
        {formatCurrency(lineTotal, settings.currency)}
      </p>
      <button
        type="button"
        onClick={() => onRemove(item.id)}
        className="p-1 text-gray-400 hover:text-red-500 transition-colors shrink-0"
        aria-label="Remove item"
      >
        <X size={18} />
      </button>
    </div>
  );
}

export default memo(CartItem);
