import { useState } from 'react';
import toast from 'react-hot-toast';
import { useSettings } from '../../context/SettingsContext';
import { CURRENCY_OPTIONS } from '../../utils/constants';

export default function TaxCurrency() {
  const { settings, updateSettings } = useSettings();
  const [taxRate, setTaxRate] = useState(settings.taxRate);
  const [currency, setCurrency] = useState(settings.currency);

  const handleSave = async () => {
    await updateSettings({ taxRate: parseFloat(taxRate) || 0, currency });
    toast.success('Tax & currency settings saved');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">Tax & Currency</h2>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tax Rate (%)</label>
        <input
          type="number"
          min="0"
          max="100"
          step="0.1"
          value={taxRate}
          onChange={(e) => setTaxRate(e.target.value)}
          className="w-full max-w-full sm:max-w-xs px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="w-full max-w-full sm:max-w-xs px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
        >
          {CURRENCY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <button
        onClick={handleSave}
        className="px-4 py-2 text-sm font-medium text-white bg-accent rounded-lg hover:bg-accent/90"
      >
        Save Changes
      </button>
    </div>
  );
}
