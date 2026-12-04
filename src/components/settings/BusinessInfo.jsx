import { useState } from 'react';
import toast from 'react-hot-toast';
import { useSettings } from '../../context/SettingsContext';

export default function BusinessInfo() {
  const { settings, updateSettings } = useSettings();
  const [form, setForm] = useState({
    storeName: settings.storeName,
    address: settings.address,
    phone: settings.phone,
    email: settings.email,
    taxId: settings.taxId,
  });

  const handleSave = async () => {
    await updateSettings(form);
    toast.success('Business info saved');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">Business Information</h2>
      {[
        { key: 'storeName', label: 'Store Name' },
        { key: 'address', label: 'Address' },
        { key: 'phone', label: 'Phone' },
        { key: 'email', label: 'Email' },
        { key: 'taxId', label: 'Tax ID' },
      ].map(({ key, label }) => (
        <div key={key}>
          <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
          <input
            type="text"
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
          />
        </div>
      ))}
      <button
        onClick={handleSave}
        className="px-4 py-2 text-sm font-medium text-white bg-accent rounded-lg hover:bg-accent/90"
      >
        Save Changes
      </button>
    </div>
  );
}
