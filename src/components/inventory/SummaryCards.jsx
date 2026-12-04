import { Package, AlertTriangle, Layers, DollarSign } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { useSettings } from '../../context/SettingsContext';
import { LOW_STOCK_THRESHOLD } from '../../utils/constants';

export default function SummaryCards({ products }) {
  const { settings } = useSettings();

  const totalProducts = products.length;
  const lowStock = products.filter(
    (p) => p.type === 'product' && p.quantity !== null && p.quantity > 0 && p.quantity <= (settings.lowStockThreshold ?? LOW_STOCK_THRESHOLD)
  ).length;
  const outOfStock = products.filter(
    (p) => p.type === 'product' && p.quantity !== null && p.quantity <= 0
  ).length;
  const totalValue = products.reduce((sum, p) => {
    if (p.type === 'product' && p.quantity !== null) {
      return sum + p.price * p.quantity;
    }
    return sum;
  }, 0);

  const cards = [
    { label: 'Total Products', value: totalProducts, icon: Package, color: 'bg-blue-100 text-blue-600' },
    { label: 'Low Stock', value: lowStock, icon: AlertTriangle, color: 'bg-amber-100 text-amber-600' },
    { label: 'Out of Stock', value: outOfStock, icon: Layers, color: 'bg-red-100 text-red-600' },
    { label: 'Inventory Value', value: formatCurrency(totalValue, settings.currency), icon: DollarSign, color: 'bg-emerald-100 text-emerald-600' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div key={card.label} className="bg-white rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">{card.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
            </div>
            <div className={`p-3 rounded-lg ${card.color}`}>
              <card.icon size={22} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
