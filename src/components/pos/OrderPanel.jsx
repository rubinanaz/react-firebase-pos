import { ShoppingCart, Receipt } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useSettings } from '../../context/SettingsContext';
import { formatCurrency } from '../../utils/formatCurrency';
import CartItem from './CartItem';
import EmptyState from '../shared/EmptyState';
import CheckoutModal from '../checkout/CheckoutModal';

export default function OrderPanel() {
  const {
    items,
    cartCount,
    removeFromCart,
    updateQty,
    clearCart,
    getSubtotal,
    getTax,
    getTotal,
  } = useCart();
  const { settings } = useSettings();
  const [showCheckout, setShowCheckout] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-sm flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-gray-900">Order</h2>
          {cartCount > 0 && (
            <span className="min-w-[1.5rem] h-6 px-2 flex items-center justify-center rounded-full bg-accent text-white text-xs font-bold">
              {cartCount > 99 ? '99+' : cartCount}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={clearCart}
          disabled={items.length === 0}
          className="text-sm font-medium text-gray-500 hover:text-red-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Clear
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 min-h-0">
        {items.length === 0 ? (
          <EmptyState
            icon={ShoppingCart}
            title="Cart is empty"
            description="Add products from the grid to start an order."
          />
        ) : (
          items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateQty={updateQty}
              onRemove={removeFromCart}
            />
          ))
        )}
      </div>

      {items.length > 0 && (
        <div className="p-4 border-t border-gray-100 space-y-3">
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatCurrency(getSubtotal(), settings.currency)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax ({settings.taxRate}%)</span>
              <span>{formatCurrency(getTax(), settings.currency)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-1">
              <span className="text-gray-900">Total</span>
              <span className="text-accent">
                {formatCurrency(getTotal(), settings.currency)}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowCheckout(true)}
            className="w-full py-3.5 bg-checkout text-white font-bold rounded-lg hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <Receipt size={20} />
            Checkout
          </button>
        </div>
      )}

      <CheckoutModal
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
      />
    </div>
  );
}
