import { memo } from 'react';
import { Pencil, Trash2, User } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { useSettings } from '../../context/SettingsContext';

function CustomerRow({ customer, onEdit, onDelete }) {
  const { settings } = useSettings();

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-3 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
            <User size={18} className="text-accent" />
          </div>
          <div>
            <p className="font-medium text-gray-900">{customer.name}</p>
            {customer.email && (
              <p className="text-xs text-gray-500">{customer.email}</p>
            )}
          </div>
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">{customer.phone}</td>
      <td className="px-6 py-4 text-sm text-gray-900">{customer.orders}</td>
      <td className="px-6 py-4 text-sm font-medium text-gray-900">
        {formatCurrency(customer.spent, settings.currency)}
      </td>
      <td className="px-3 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(customer)}
            className="p-1.5 text-gray-400 hover:text-accent hover:bg-accent/10 rounded transition-colors"
          >
            <Pencil size={16} />
          </button>
          <button
            onClick={() => onDelete(customer)}
            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default memo(CustomerRow);
