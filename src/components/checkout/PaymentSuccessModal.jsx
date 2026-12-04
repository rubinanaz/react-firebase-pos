import { useState } from 'react';
import { Printer } from 'lucide-react';
import Modal from '../shared/Modal';
import { formatCurrency } from '../../utils/formatCurrency';
import toast from 'react-hot-toast';

const RECEIPT_TYPES = {
  thermal: 'thermal',
  a4: 'a4',
};

export default function PaymentSuccessModal({
  isOpen,
  onClose,
  total,
  orderNumber,
  currency,
  customerEmail,
}) {
  const [receiptType, setReceiptType] = useState(RECEIPT_TYPES.thermal);
  const [emailInvoice, setEmailInvoice] = useState(false);

  const hasEmail = Boolean(customerEmail);

  const handleComplete = () => {
    const label = receiptType === RECEIPT_TYPES.thermal ? 'Thermal (80mm)' : 'A4 Invoice';
    toast.success(`${label} receipt sent to printer`);
    if (emailInvoice && hasEmail) {
      toast.success(`Invoice emailed to ${customerEmail}`);
    }
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md" showClose>
      <div className="px-6 pb-6 pt-2 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Payment Successful</h2>
        <p className="text-sm text-gray-500 mt-2 font-mono">
          Order #{orderNumber}
        </p>

        <div className="mt-6 p-6 bg-primary-light rounded-xl border border-accent/20">
          <p className="text-sm text-gray-600 mb-1">Total Amount</p>
          <p className="text-4xl font-bold text-accent">
            {formatCurrency(total, currency)}
          </p>
        </div>

        <div className="mt-6 text-left">
          <h3 className="text-sm font-semibold text-gray-900 mb-3 text-center">
            Select Receipt Type
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setReceiptType(RECEIPT_TYPES.thermal)}
              className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                receiptType === RECEIPT_TYPES.thermal
                  ? 'border-accent bg-primary-light'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Printer size={24} className="text-accent" />
              <span className="text-sm font-semibold text-gray-900">Print Thermal</span>
              <span className="text-xs text-gray-500">(80mm Receipt)</span>
            </button>
            <button
              type="button"
              onClick={() => setReceiptType(RECEIPT_TYPES.a4)}
              className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                receiptType === RECEIPT_TYPES.a4
                  ? 'border-accent bg-primary-light'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Printer size={24} className="text-accent" />
              <span className="text-sm font-semibold text-gray-900">Print A4</span>
              <span className="text-xs text-gray-500">(Standard Invoice)</span>
            </button>
          </div>
        </div>

        <div className="mt-5 text-left">
          <label
            className={`flex items-start gap-3 p-3 rounded-lg border ${
              hasEmail ? 'border-gray-200 cursor-pointer hover:bg-gray-50' : 'border-gray-100 bg-gray-50 cursor-not-allowed opacity-60'
            }`}
          >
            <input
              type="checkbox"
              checked={emailInvoice}
              disabled={!hasEmail}
              onChange={(e) => setEmailInvoice(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent"
            />
            <div>
              <span className="text-sm font-medium text-gray-900">Email Invoice</span>
              {!hasEmail && (
                <p className="text-xs text-gray-500 mt-0.5">
                  No email provided for this customer
                </p>
              )}
            </div>
          </label>
        </div>

        <button
          type="button"
          onClick={handleComplete}
          className="w-full mt-6 py-3.5 bg-accent text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
        >
          Complete
        </button>
      </div>
    </Modal>
  );
}
