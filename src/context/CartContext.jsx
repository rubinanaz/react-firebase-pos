import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import toast from 'react-hot-toast';
import { getSubtotal, getTaxAmount, getTotal } from '../utils/calculateTax';
import { useSettings } from './SettingsContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const { settings } = useSettings();

  const addToCart = useCallback((product) => {
    if (product.type === 'product' && product.quantity !== null && product.quantity <= 0) {
      toast.error(`${product.name} is out of stock`);
      return;
    }

    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        if (product.type === 'product' && product.quantity !== null) {
          if (existing.quantity >= existing.stockQty) {
            toast.error(`Only ${existing.stockQty} units available`);
            return prev;
          }
        }
        toast.success(`Updated ${product.name} quantity`);
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      toast.success(`Added ${product.name} to cart`);
      return [
        ...prev,
        {
          ...product,
          quantity: 1,
          stockQty: product.type === 'service' ? null : product.quantity,
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((productId, options = {}) => {
    setItems((prev) => {
      const hadItem = prev.some((i) => i.id === productId);
      if (!hadItem) return prev;
      if (!options.silent) toast.success('Item removed from cart');
      return prev.filter((i) => i.id !== productId);
    });
  }, []);

  const updateQty = useCallback((productId, qty, maxQty) => {
    if (qty < 1) return;
    if (maxQty !== null && maxQty !== undefined && qty > maxQty) {
      toast.error(`Only ${maxQty} units available`);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === productId ? { ...i, quantity: qty } : i))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setSelectedCustomer(null);
  }, []);

  const cartCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(() => getSubtotal(items), [items]);
  const tax = useMemo(() => getTaxAmount(subtotal, settings.taxRate), [subtotal, settings.taxRate]);
  const total = useMemo(() => getTotal(subtotal, settings.taxRate), [subtotal, settings.taxRate]);

  const value = {
    items,
    selectedCustomer,
    setSelectedCustomer,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    getSubtotal: () => subtotal,
    getTax: () => tax,
    getTotal: () => total,
    cartCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
