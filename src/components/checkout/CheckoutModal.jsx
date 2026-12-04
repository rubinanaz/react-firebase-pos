import { useState, useEffect } from 'react';
import {
  Wallet,
  CreditCard,
  Receipt,
  Loader2,
  UserPlus,
  Search,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '../shared/Modal';
import CustomerSelectModal from '../customers/CustomerSelectModal';
import { useCart } from '../../context/CartContext';
import { useSettings } from '../../context/SettingsContext';
import { formatCurrency } from '../../utils/formatCurrency';
import { generateTransactionId } from '../../utils/generateTransactionId';
import { useFirebaseData } from '../../context/FirebaseDataContext';
import PaymentSuccessModal from './PaymentSuccessModal';

const PAYMENT_METHODS = {
  cash: 'cash',
  card: 'card',
};

const CUSTOMER_MODES = {
  existing: 'existing',
  new: 'new',
};

export default function CheckoutModal({ isOpen, onClose }) {
  const { items, selectedCustomer, setSelectedCustomer, getSubtotal, getTax, getTotal, clearCart } =
    useCart();
  const { settings } = useSettings();
  const { completeOrder, customers } = useFirebaseData();

  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS.cash);
  const [amountReceived, setAmountReceived] = useState('');
  const [customerMode, setCustomerMode] = useState(CUSTOMER_MODES.existing);
  const [customerInfo, setCustomerInfo] = useState({ name: '', email: '', phone: '' });
  const [customerErrors, setCustomerErrors] = useState({});
  const [showSelectModal, setShowSelectModal] = useState(false);
  const [stripeCard, setStripeCard] = useState({ number: '', expiry: '', cvc: '' });
  const [processing, setProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const subtotal = getSubtotal();
  const tax = getTax();
  const total = getTotal();

  useEffect(() => {
    if (isOpen) {
      setAmountReceived(total.toFixed(2));
      setCustomerMode(CUSTOMER_MODES.existing);
      setCustomerInfo({
        name: selectedCustomer?.name || '',
        email: selectedCustomer?.email || '',
        phone: selectedCustomer?.phone || '',
      });
      setCustomerErrors({});
      setPaymentMethod(PAYMENT_METHODS.cash);
      setShowSuccess(false);
      setProcessing(false);
    }
  }, [isOpen, total, selectedCustomer]);

  const handleModeChange = (mode) => {
    setCustomerMode(mode);
    setCustomerErrors({});
    if (mode === CUSTOMER_MODES.new) {
      setSelectedCustomer(null);
      setCustomerInfo({ name: '', email: '', phone: '' });
    } else if (mode === CUSTOMER_MODES.existing && !selectedCustomer) {
      setCustomerInfo({ name: '', email: '', phone: '' });
    }
  };

  const handleSelectCustomer = (customer) => {
    setSelectedCustomer(customer);
    setCustomerInfo({
      name: customer.name,
      email: customer.email || '',
      phone: customer.phone || '',
    });
    setCustomerMode(CUSTOMER_MODES.existing);
    setCustomerErrors({});
    setShowSelectModal(false);
    toast.success(`Customer: ${customer.name}`);
  };

  const validateCustomer = () => {
    if (customerMode === CUSTOMER_MODES.new) {
      const errs = {};
      if (!customerInfo.name.trim()) errs.name = 'Name is required';
      if (!customerInfo.phone.trim()) errs.phone = 'Phone is required';
      setCustomerErrors(errs);
      return Object.keys(errs).length === 0;
    }
    if (customerMode === CUSTOMER_MODES.existing && !selectedCustomer) {
      toast.error('Please select a customer or choose New Customer');
      return false;
    }
    return true;
  };

  const handleCompleteOrder = async () => {
    if (items.length === 0) return;
    if (!validateCustomer()) return;

    if (paymentMethod === PAYMENT_METHODS.card) {
      if (!stripeCard.number || !stripeCard.expiry || !stripeCard.cvc) {
        toast.error('Please fill in all card details');
        return;
      }
    }

    setProcessing(true);
    try {
      const id = generateTransactionId();
      const newCustomerId = await completeOrder({
        orderNumber: id,
        items,
        subtotal,
        tax,
        total,
        paymentMethod,
        customerInfo,
        customerId: selectedCustomer?.id,
        customerMode,
      });
      setOrderNumber(id);
      setShowSuccess(true);
      if (customerMode === CUSTOMER_MODES.new && newCustomerId) {
        toast.success('New customer saved and order completed!');
      } else {
        toast.success('Payment completed successfully!');
      }
    } catch (err) {
      console.error(err);
      if (err.message === 'CUSTOMER_VALIDATION') {
        toast.error('Name and phone are required for new customers');
        setCustomerErrors({ name: 'Required', phone: 'Required' });
      } else {
        toast.error('Failed to complete order. Please try again.');
      }
    } finally {
      setProcessing(false);
    }
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    setCustomerInfo({ name: '', email: '', phone: '' });
    setCustomerMode(CUSTOMER_MODES.existing);
    setStripeCard({ number: '', expiry: '', cvc: '' });
    clearCart();
    onClose();
  };

  if (!isOpen) return null;

  if (showSuccess) {
    return (
      <PaymentSuccessModal
        isOpen
        onClose={handleSuccessClose}
        total={total}
        orderNumber={orderNumber}
        currency={settings.currency}
        customerEmail={customerInfo.email.trim()}
      />
    );
  }

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="Complete Payment" size="lg">
        <div className="flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto space-y-6 pr-1 -mr-1">
            <section>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Payment Method</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod(PAYMENT_METHODS.cash)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    paymentMethod === PAYMENT_METHODS.cash
                      ? 'border-accent bg-primary-light'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <Wallet
                    size={28}
                    className={
                      paymentMethod === PAYMENT_METHODS.cash ? 'text-accent' : 'text-gray-500'
                    }
                  />
                  <span className="text-sm font-semibold text-gray-900">Cash</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod(PAYMENT_METHODS.card)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    paymentMethod === PAYMENT_METHODS.card
                      ? 'border-accent bg-primary-light'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <CreditCard
                    size={28}
                    className={
                      paymentMethod === PAYMENT_METHODS.card ? 'text-accent' : 'text-gray-500'
                    }
                  />
                  <span className="text-sm font-semibold text-gray-900">Card (Stripe)</span>
                </button>
              </div>

              {paymentMethod === PAYMENT_METHODS.cash && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amount Received (Optional)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={amountReceived}
                    onChange={(e) => setAmountReceived(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                  />
                </div>
              )}

              {paymentMethod === PAYMENT_METHODS.card && (
                <div className="mt-4 space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                    Stripe Payment
                  </p>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      placeholder="4242 4242 4242 4242"
                      value={stripeCard.number}
                      onChange={(e) => setStripeCard({ ...stripeCard, number: e.target.value })}
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Expiry</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={stripeCard.expiry}
                        onChange={(e) => setStripeCard({ ...stripeCard, expiry: e.target.value })}
                        className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                      <input
                        type="text"
                        placeholder="123"
                        value={stripeCard.cvc}
                        onChange={(e) => setStripeCard({ ...stripeCard, cvc: e.target.value })}
                        className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}
            </section>

            <section>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Customer</h3>
              <div className="flex gap-1 mb-4 bg-gray-100 p-1 rounded-lg">
                {[
                  { id: CUSTOMER_MODES.existing, label: 'Existing', icon: Search },
                  { id: CUSTOMER_MODES.new, label: 'New', icon: UserPlus },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleModeChange(id)}
                    className={`flex-1 flex items-center justify-center gap-1 py-2 text-xs font-medium rounded-md transition-colors ${
                      customerMode === id
                        ? 'bg-white text-accent shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Icon size={14} />
                    {label}
                  </button>
                ))}
              </div>

              {customerMode === CUSTOMER_MODES.existing && (
                <div className="space-y-3">
                  {selectedCustomer ? (
                    <div className="flex items-center justify-between p-3 bg-primary-light border border-accent/30 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{selectedCustomer.name}</p>
                        <p className="text-sm text-gray-600">{selectedCustomer.phone}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCustomer(null);
                          setCustomerInfo({ name: '', email: '', phone: '' });
                        }}
                        className="p-1 text-gray-400 hover:text-red-500"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowSelectModal(true)}
                      className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-200 rounded-lg text-sm font-medium text-accent hover:border-accent hover:bg-primary-light/50 transition-colors"
                    >
                      <Search size={18} />
                      Search & select customer
                    </button>
                  )}
                </div>
              )}

              {customerMode === CUSTOMER_MODES.new && (
                <div className="space-y-3 p-3 bg-amber-50/50 border border-amber-100 rounded-lg">
                  <p className="text-xs text-amber-800">
                    Customer will be saved to your database when the order completes.
                  </p>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={customerInfo.name}
                      onChange={(e) =>
                        setCustomerInfo({ ...customerInfo, name: e.target.value })
                      }
                      className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 ${
                        customerErrors.name ? 'border-red-500' : 'border-gray-200'
                      }`}
                    />
                    {customerErrors.name && (
                      <p className="text-xs text-red-500 mt-1">{customerErrors.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="+92 300 1234567"
                      value={customerInfo.phone}
                      onChange={(e) =>
                        setCustomerInfo({ ...customerInfo, phone: e.target.value })
                      }
                      className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 ${
                        customerErrors.phone ? 'border-red-500' : 'border-gray-200'
                      }`}
                    />
                    {customerErrors.phone && (
                      <p className="text-xs text-red-500 mt-1">{customerErrors.phone}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={customerInfo.email}
                      onChange={(e) =>
                        setCustomerInfo({ ...customerInfo, email: e.target.value })
                      }
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                    />
                  </div>
                </div>
              )}
            </section>

            <section>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Order Summary</h3>
              <div className="bg-gray-50 rounded-lg p-4 space-y-2 max-h-40 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-700">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-medium text-gray-900">
                      {formatCurrency(item.price * item.quantity, settings.currency)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 space-y-1.5 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal, settings.currency)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Tax ({settings.taxRate}%)</span>
                  <span>{formatCurrency(tax, settings.currency)}</span>
                </div>
                <div className="flex justify-between text-base font-bold pt-1">
                  <span className="text-gray-900">Total</span>
                  <span className="text-accent">{formatCurrency(total, settings.currency)}</span>
                </div>
              </div>
            </section>
          </div>

          <div className="pt-4 mt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={handleCompleteOrder}
              disabled={processing || items.length === 0}
              className="w-full py-3.5 bg-accent text-white font-bold rounded-lg hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {processing ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Receipt size={20} />
                  Complete Order
                </>
              )}
            </button>
          </div>
        </div>
      </Modal>

      <CustomerSelectModal
        isOpen={showSelectModal}
        onClose={() => setShowSelectModal(false)}
        customers={customers}
        onSelect={handleSelectCustomer}
      />
    </>
  );
}
