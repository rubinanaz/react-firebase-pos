import { useState } from 'react';
import toast from 'react-hot-toast';
import { useSettings } from '../../context/SettingsContext';

export default function Preferences() {
  const { settings, updateSettings } = useSettings();
  const [theme, setTheme] = useState(settings.theme);
  const [lowStockThreshold, setLowStockThreshold] = useState(settings.lowStockThreshold);

  const handleSave = async () => {
    await updateSettings({
      theme,
      lowStockThreshold: parseInt(lowStockThreshold, 10) || 5,
    });
    toast.success('Preferences saved');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">Preferences</h2>
      <div className="flex items-center justify-between max-w-md">
        <div>
          <p className="text-sm font-medium text-gray-700">Theme</p>
          <p className="text-xs text-gray-500">UI preview only — not persisted globally</p>
        </div>
        <button
          type="button"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className={`relative w-11 h-6 rounded-full transition-colors ${
            theme === 'dark' ? 'bg-accent' : 'bg-gray-300'
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
              theme === 'dark' ? 'translate-x-5' : ''
            }`}
          />
        </button>
        <span className="text-sm text-gray-600 capitalize ml-2">{theme}</span>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Low Stock Threshold
        </label>
        <input
          type="number"
          min="1"
          value={lowStockThreshold}
          onChange={(e) => setLowStockThreshold(e.target.value)}
          className="w-full max-w-xs px-3 py-2 border border-gray-200 rounded-lg text-sm"
        />
        <p className="text-xs text-gray-500 mt-1">
          Products with quantity at or below this value show a low stock warning.
        </p>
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
