import { useState } from 'react';
import toast from 'react-hot-toast';
import { useSettings } from '../../context/SettingsContext';

export default function ReceiptEditor() {
  const { settings, updateSettings } = useSettings();
  const [header, setHeader] = useState(settings.receiptHeader);
  const [footer, setFooter] = useState(settings.receiptFooter);

  const handleSave = async () => {
    await updateSettings({ receiptHeader: header, receiptFooter: footer });
    toast.success('Receipt template saved');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Receipt Template</h2>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Header Text</label>
          <textarea
            value={header}
            onChange={(e) => setHeader(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Footer Text</label>
          <textarea
            value={footer}
            onChange={(e) => setFooter(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
        </div>
        <button
          onClick={handleSave}
          className="px-4 py-2 text-sm font-medium text-white bg-accent rounded-lg hover:bg-accent/90"
        >
          Save Changes
        </button>
      </div>
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Thermal Preview</p>
        <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-4 max-w-xs font-mono text-xs shadow-inner">
          <p className="text-center font-bold mb-2">{settings.storeName}</p>
          <p className="text-center text-gray-500 mb-2">{settings.address}</p>
          <p className="text-center border-b border-dashed border-gray-300 pb-2 mb-2">
            {header}
          </p>
          <div className="space-y-1 mb-2">
            <div className="flex justify-between">
              <span>Sample Item</span>
              <span>$9.99</span>
            </div>
            <div className="flex justify-between">
              <span>Another Item</span>
              <span>$4.99</span>
            </div>
          </div>
          <div className="border-t border-dashed border-gray-300 pt-2 space-y-0.5">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>$14.98</span>
            </div>
            <div className="flex justify-between">
              <span>Tax ({settings.taxRate}%)</span>
              <span>$1.50</span>
            </div>
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>$16.48</span>
            </div>
          </div>
          <p className="text-center border-t border-dashed border-gray-300 pt-2 mt-2 text-gray-500">
            {footer}
          </p>
        </div>
      </div>
    </div>
  );
}
